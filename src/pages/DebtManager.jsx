import React, { useState, useEffect } from "react";
import { Debt, Payment } from "../entities/all.js";
import { Button } from "../components/ui/button.jsx";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import DebtForm from "../components/debt/DebtForm";
import DebtCard from "../components/debt/DebtCard";
import PaymentForm from "../components/debt/PaymentForm";

export default function DebtManager() {
  const [debts, setDebts] = useState([]);
  const [showDebtForm, setShowDebtForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingDebt, setEditingDebt] = useState(null);
  const [selectedDebtForPayment, setSelectedDebtForPayment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDebts();
  }, []);

  const loadDebts = async () => {
    try {
      const data = await Debt.list("-created_date");
      setDebts(data);
    } catch (error) {
      console.error("Error loading debts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDebt = async (debtData) => {
    try {
      if (editingDebt) {
        await Debt.update(editingDebt.id, debtData);
      } else {
        await Debt.create(debtData);
      }
      setShowDebtForm(false);
      setEditingDebt(null);
      loadDebts();
    } catch (error) {
      console.error("Error saving debt:", error);
    }
  };

  const handleMakePayment = async (paymentData) => {
    try {
      await Payment.create(paymentData);

      // Update debt balance
      const debt = debts.find((d) => d.id === paymentData.debt_id);
      if (debt) {
        const newBalance = debt.current_balance - paymentData.amount;
        await Debt.update(debt.id, {
          current_balance: Math.max(0, newBalance),
        });
      }

      setShowPaymentForm(false);
      setSelectedDebtForPayment(null);
      loadDebts();
    } catch (error) {
      console.error("Error making payment:", error);
    }
  };

  const handleEditDebt = (debt) => {
    setEditingDebt(debt);
    setShowDebtForm(true);
  };

  const handleDeleteDebt = async (debt) => {
    if (
      window.confirm(
        `Are you sure you want to delete "${debt.name}"? This action cannot be undone.`
      )
    ) {
      try {
        await Debt.delete(debt.id);
        loadDebts();
      } catch (error) {
        console.error("Error deleting debt:", error);
      }
    }
  };

  const handlePayDebt = (debt) => {
    setSelectedDebtForPayment(debt);
    setShowPaymentForm(true);
  };

  const getTotalDebt = () => {
    return debts.reduce(
      (total, debt) => total + (debt.current_balance || 0),
      0
    );
  };

  if (loading) {
    return (
      <div className="p-8 max-w-6xl mx-auto">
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
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Debt Manager</h1>
            <p className="text-slate-600 mt-1">
              Total Debt:{" "}
              <span className="font-bold text-red-600">
                ${getTotalDebt().toLocaleString()}
              </span>
            </p>
          </div>
          <Button
            onClick={() => setShowDebtForm(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Debt
          </Button>
        </motion.div>

        <AnimatePresence>
          {showDebtForm && (
            <DebtForm
              debt={editingDebt}
              onSave={handleSaveDebt}
              onCancel={() => {
                setShowDebtForm(false);
                setEditingDebt(null);
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showPaymentForm && selectedDebtForPayment && (
            <PaymentForm
              debt={selectedDebtForPayment}
              onSave={handleMakePayment}
              onCancel={() => {
                setShowPaymentForm(false);
                setSelectedDebtForPayment(null);
              }}
            />
          )}
        </AnimatePresence>

        <div className="grid gap-6">
          <AnimatePresence>
            {debts.map((debt) => (
              <DebtCard
                key={debt.id}
                debt={debt}
                onEdit={handleEditDebt}
                onMakePayment={handlePayDebt}
                onDelete={handleDeleteDebt}
              />
            ))}
          </AnimatePresence>

          {debts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-slate-500 text-lg">No debts tracked yet</p>
              <p className="text-slate-400">
                Add your first debt to get started on your journey to financial
                freedom
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
