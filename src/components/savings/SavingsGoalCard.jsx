import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import { Button } from "../ui/button.jsx";
import { Badge } from "../ui/badge.jsx";
import { Progress } from "../ui/progress.jsx";
import { Edit, Plus, Target, Calendar, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { formatCurrency } from "../shared/currencyUtils";

export default function SavingsGoalCard({
  goal,
  onEdit,
  onAddSavings,
  onDelete,
}) {
  const getProgress = () => {
    return (goal.current_amount / goal.target_amount) * 100;
  };

  const getRemainingAmount = () => {
    return Math.max(0, goal.target_amount - goal.current_amount);
  };

  const getPriorityColor = () => {
    const colors = {
      low: "bg-blue-100 text-blue-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-orange-100 text-orange-800",
      critical: "bg-red-100 text-red-800",
    };
    return colors[goal.priority] || colors.medium;
  };

  const getCategoryColor = () => {
    const colors = {
      emergency_fund: "bg-red-100 text-red-800",
      vacation: "bg-purple-100 text-purple-800",
      car: "bg-blue-100 text-blue-800",
      house_down_payment: "bg-green-100 text-green-800",
      education: "bg-indigo-100 text-indigo-800",
      other: "bg-gray-100 text-gray-800",
    };
    return colors[goal.category] || colors.other;
  };

  const getDaysRemaining = () => {
    if (!goal.target_date) return null;
    const today = new Date();
    const targetDate = new Date(goal.target_date);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysRemaining = getDaysRemaining();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-lg font-bold text-slate-900">
                {goal.name}
              </CardTitle>
              <div className="flex gap-2 flex-wrap">
                <Badge className={getPriorityColor()}>
                  {goal.priority} priority
                </Badge>
                <Badge className={getCategoryColor()}>
                  {goal.category.replace("_", " ")}
                </Badge>
              </div>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" onClick={() => onEdit(goal)}>
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(goal)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="text-center space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-2xl font-bold text-green-600">
                {formatCurrency(goal.current_amount, goal.currency)}
              </span>
              <span className="text-lg text-slate-600">
                of {formatCurrency(goal.target_amount, goal.currency)}
              </span>
            </div>

            <Progress value={getProgress()} className="h-3" />

            <div className="text-sm text-slate-600">
              <p className="font-medium">
                {getProgress().toFixed(1)}% Complete
              </p>
              <p>
                Remaining: {formatCurrency(getRemainingAmount(), goal.currency)}
              </p>
            </div>
          </div>

          {goal.target_date && (
            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
              <Calendar className="w-4 h-4" />
              <span>
                Target: {new Date(goal.target_date).toLocaleDateString()}
              </span>
              {daysRemaining !== null && (
                <span
                  className={`ml-auto font-medium ${
                    daysRemaining < 30 ? "text-orange-600" : "text-green-600"
                  }`}
                >
                  {daysRemaining > 0 ? `${daysRemaining} days left` : "Overdue"}
                </span>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={() => onAddSavings(goal)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              disabled={goal.current_amount >= goal.target_amount}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Money
            </Button>

            <Button variant="outline" onClick={() => onEdit(goal)}>
              <Target className="w-4 h-4 mr-1" />
              Edit Goal
            </Button>
          </div>

          {goal.current_amount >= goal.target_amount && (
            <div className="text-center p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-bold">🎉 Goal Achieved!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
