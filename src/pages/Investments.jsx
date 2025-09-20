import React, { useState, useEffect } from "react";
import { Investment } from "../entities/all.js";
import User from "../entities/User.js";
import { Button } from "../components/ui/button.jsx";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "../components/shared/currencyUtils";

import InvestmentForm from "../components/investments/InvestmentForm";
import InvestmentCard from "../components/investments/InvestmentCard";
import PortfolioSummary from "../components/investments/PortfolioSummary";

export default function Investments() {
  const [investments, setInvestments] = useState([]);
  const [user, setUser] = useState(null);
  const [showInvestmentForm, setShowInvestmentForm] = useState(false);
  const [editingInvestment, setEditingInvestment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [currentUser, investmentsData] = await Promise.all([
        User.me(),
        Investment.list("-created_date"),
      ]);

      setUser(currentUser);
      setInvestments(investmentsData);
    } catch (error) {
      console.error("Error loading investments:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveInvestment = async (investmentData) => {
    try {
      if (editingInvestment) {
        await Investment.update(editingInvestment.id, investmentData);
      } else {
        await Investment.create(investmentData);
      }
      setShowInvestmentForm(false);
      setEditingInvestment(null);
      loadData();
    } catch (error) {
      console.error("Error saving investment:", error);
    }
  };

  const handleEditInvestment = (investment) => {
    setEditingInvestment(investment);
    setShowInvestmentForm(true);
  };

  const handleDeleteInvestment = async (investment) => {
    if (
      window.confirm(
        `Are you sure you want to delete "${
          investment.symbol || investment.name
        }"? This action cannot be undone.`
      )
    ) {
      try {
        await Investment.delete(investment.id);
        loadData();
      } catch (error) {
        console.error("Error deleting investment:", error);
      }
    }
  };

  const getTotalInvested = () => {
    return investments.reduce(
      (total, inv) =>
        total + (inv.shares_owned || 0) * (inv.average_cost_per_share || 0),
      0
    );
  };

  const getTotalCurrentValue = () => {
    return investments.reduce(
      (total, inv) =>
        total +
        (inv.shares_owned || 0) *
          (inv.current_price || inv.average_cost_per_share || 0),
      0
    );
  };

  const getTotalGainLoss = () => {
    return getTotalCurrentValue() - getTotalInvested();
  };

  const currency = user?.preferred_currency || "USD";

  if (loading) {
    return (
      <div className="p-8 max-w-7xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid gap-6">
            {Array(3)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
              ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Investment Portfolio
            </h1>
            <p className="text-slate-600 mt-1">
              Portfolio Value:{" "}
              <span className="font-bold text-blue-600">
                {formatCurrency(getTotalCurrentValue(), currency)}
              </span>
              <span
                className={`ml-2 font-medium ${
                  getTotalGainLoss() >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                ({getTotalGainLoss() >= 0 ? "+" : ""}
                {formatCurrency(getTotalGainLoss(), currency)})
              </span>
            </p>
          </div>
          <Button
            onClick={() => setShowInvestmentForm(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Investment
          </Button>
        </motion.div>

        <PortfolioSummary
          investments={investments}
          currency={currency}
          totalInvested={getTotalInvested()}
          totalCurrentValue={getTotalCurrentValue()}
          totalGainLoss={getTotalGainLoss()}
        />

        <AnimatePresence>
          {showInvestmentForm && (
            <InvestmentForm
              investment={editingInvestment}
              onSave={handleSaveInvestment}
              onCancel={() => {
                setShowInvestmentForm(false);
                setEditingInvestment(null);
              }}
            />
          )}
        </AnimatePresence>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {investments.map((investment) => (
              <InvestmentCard
                key={investment.id}
                investment={investment}
                onEdit={handleEditInvestment}
                onDelete={handleDeleteInvestment}
                currency={currency}
              />
            ))}
          </AnimatePresence>

          {investments.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full text-center py-12"
            >
              <p className="text-slate-500 text-lg">
                No investments tracked yet
              </p>
              <p className="text-slate-400">
                Add your first investment to start building your portfolio
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
