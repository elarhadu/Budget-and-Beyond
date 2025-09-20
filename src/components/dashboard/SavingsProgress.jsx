import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card.jsx";
import { Progress } from "../ui/progress.jsx";
import { Badge } from "../ui/badge.jsx";
import { Target, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function SavingsProgress({ goals }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const getProgress = (goal) => {
    return (goal.current_amount / goal.target_amount) * 100;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: "bg-blue-100 text-blue-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-orange-100 text-orange-800",
      critical: "bg-red-100 text-red-800",
    };
    return colors[priority] || colors.medium;
  };

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5 text-green-600" />
          <span className="text-xl font-bold text-slate-900">
            Savings Goals
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-slate-500">No savings goals set</p>
            <p className="text-sm text-slate-400">
              Create your first goal to start saving
            </p>
          </div>
        ) : (
          goals.slice(0, 4).map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border border-slate-200 rounded-xl hover:shadow-md transition-all duration-200"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-slate-900">{goal.name}</h4>
                  <Badge className={`mt-1 ${getPriorityColor(goal.priority)}`}>
                    {goal.priority} priority
                  </Badge>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">
                    {formatCurrency(goal.current_amount)}
                  </p>
                  <p className="text-xs text-slate-500">
                    of {formatCurrency(goal.target_amount)}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Progress</span>
                  <span className="font-medium text-slate-900 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {getProgress(goal).toFixed(1)}%
                  </span>
                </div>
                <Progress value={getProgress(goal)} className="h-2" />

                {goal.target_date && (
                  <p className="text-xs text-slate-500 text-center">
                    Target: {new Date(goal.target_date).toLocaleDateString()}
                  </p>
                )}
              </div>
            </motion.div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
