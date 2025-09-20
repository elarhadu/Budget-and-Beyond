import React, { useState, useEffect } from "react";
import { SavingsGoal } from "../entities/all.js";
import User from "../entities/User.js";
import { Button } from "../components/ui/button.jsx";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "../components/shared/currencyUtils";

import SavingsGoalForm from "../components/savings/SavingsGoalForm";
import SavingsGoalCard from "../components/savings/SavingsGoalCard";
import AddSavingsForm from "../components/savings/AddSavingsForm";

export default function SavingsGoals() {
  const [goals, setGoals] = useState([]);
  const [user, setUser] = useState(null);
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [showAddSavingsForm, setShowAddSavingsForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [selectedGoalForSaving, setSelectedGoalForSaving] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [currentUser, goalsData] = await Promise.all([
        User.me(),
        SavingsGoal.list("-created_date"),
      ]);

      setUser(currentUser);
      setGoals(goalsData);
    } catch (error) {
      console.error("Error loading savings goals:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveGoal = async (goalData) => {
    try {
      if (editingGoal) {
        await SavingsGoal.update(editingGoal.id, goalData);
      } else {
        await SavingsGoal.create(goalData);
      }
      setShowGoalForm(false);
      setEditingGoal(null);
      loadData();
    } catch (error) {
      console.error("Error saving goal:", error);
    }
  };

  const handleAddSavings = async (savingsData) => {
    try {
      const goal = goals.find((g) => g.id === savingsData.goal_id);
      if (goal) {
        const newAmount = goal.current_amount + savingsData.amount;
        await SavingsGoal.update(goal.id, {
          current_amount: Math.min(newAmount, goal.target_amount),
        });
      }

      setShowAddSavingsForm(false);
      setSelectedGoalForSaving(null);
      loadData();
    } catch (error) {
      console.error("Error adding savings:", error);
    }
  };

  const handleEditGoal = (goal) => {
    setEditingGoal(goal);
    setShowGoalForm(true);
  };

  const handleDeleteGoal = async (goal) => {
    if (
      window.confirm(
        `Are you sure you want to delete "${goal.name}"? This action cannot be undone.`
      )
    ) {
      try {
        await SavingsGoal.delete(goal.id);
        loadData();
      } catch (error) {
        console.error("Error deleting savings goal:", error);
      }
    }
  };

  const handleAddToSavings = (goal) => {
    setSelectedGoalForSaving(goal);
    setShowAddSavingsForm(true);
  };

  const getTotalSaved = () => {
    return goals.reduce((total, goal) => total + (goal.current_amount || 0), 0);
  };

  const getTotalTarget = () => {
    return goals.reduce((total, goal) => total + (goal.target_amount || 0), 0);
  };

  const currency = user?.preferred_currency || "USD";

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
            <h1 className="text-3xl font-bold text-slate-900">Savings Goals</h1>
            <p className="text-slate-600 mt-1">
              Total Saved:{" "}
              <span className="font-bold text-green-600">
                {formatCurrency(getTotalSaved(), currency)}
              </span>
              {getTotalTarget() > 0 && (
                <span className="text-slate-500">
                  {" "}
                  of {formatCurrency(getTotalTarget(), currency)} target
                </span>
              )}
            </p>
          </div>
          <Button
            onClick={() => setShowGoalForm(true)}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Savings Goal
          </Button>
        </motion.div>

        <AnimatePresence>
          {showGoalForm && (
            <SavingsGoalForm
              goal={editingGoal}
              onSave={handleSaveGoal}
              onCancel={() => {
                setShowGoalForm(false);
                setEditingGoal(null);
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showAddSavingsForm && selectedGoalForSaving && (
            <AddSavingsForm
              goal={selectedGoalForSaving}
              onSave={handleAddSavings}
              onCancel={() => {
                setShowAddSavingsForm(false);
                setSelectedGoalForSaving(null);
              }}
              currency={currency}
            />
          )}
        </AnimatePresence>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {goals.map((goal) => (
              <SavingsGoalCard
                key={goal.id}
                goal={goal}
                onEdit={handleEditGoal}
                onAddSavings={handleAddToSavings}
                onDelete={handleDeleteGoal}
                currency={currency}
              />
            ))}
          </AnimatePresence>

          {goals.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full text-center py-12"
            >
              <p className="text-slate-500 text-lg">No savings goals set yet</p>
              <p className="text-slate-400">
                Create your first goal to start building your financial future
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
