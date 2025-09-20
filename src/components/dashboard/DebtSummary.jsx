import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card.jsx";
import { Progress } from "../ui/progress.jsx";
import { Badge } from "../ui/badge.jsx";
import { AlertTriangle, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function DebtSummary({ debts }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const getDebtProgress = (debt) => {
    const paid = debt.original_amount - debt.current_balance;
    return (paid / debt.original_amount) * 100;
  };

  const getUrgentDebts = () => {
    return debts.filter((debt) => {
      const dueDate = new Date(debt.due_date);
      const today = new Date();
      const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
      return daysUntilDue <= 7;
    });
  };

  const urgentDebts = getUrgentDebts();

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">
            Debt Overview
          </span>
          {urgentDebts.length > 0 && (
            <Badge variant="destructive" className="flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              {urgentDebts.length} Due Soon
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {debts.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-500">No debts tracked yet</p>
            <p className="text-sm text-slate-400">
              Add your first debt to get started
            </p>
          </div>
        ) : (
          debts.slice(0, 5).map((debt, index) => (
            <motion.div
              key={debt.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border border-slate-200 rounded-xl hover:shadow-md transition-all duration-200"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-slate-900">{debt.name}</h4>
                  <p className="text-sm text-slate-600">{debt.creditor}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">
                    {formatCurrency(debt.current_balance)}
                  </p>
                  <p className="text-xs text-slate-500">
                    of {formatCurrency(debt.original_amount)}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Progress</span>
                  <span className="font-medium text-slate-900">
                    {getDebtProgress(debt).toFixed(1)}% paid
                  </span>
                </div>
                <Progress value={getDebtProgress(debt)} className="h-2" />

                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>Min: {formatCurrency(debt.minimum_payment)}/month</span>
                  {debt.due_date && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Due: {new Date(debt.due_date).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
