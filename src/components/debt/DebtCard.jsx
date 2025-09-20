import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import { Button } from "../ui/button.jsx";
import { Badge } from "../ui/badge.jsx";
import { Progress } from "../ui/progress.jsx";
import {
  Edit,
  DollarSign,
  Calendar,
  Percent,
  AlertTriangle,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function DebtCard({ debt, onEdit, onMakePayment, onDelete }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: debt.currency || "USD",
    }).format(amount || 0);
  };

  const getProgress = () => {
    const paid = debt.original_amount - debt.current_balance;
    return (paid / debt.original_amount) * 100;
  };

  const getTypeColor = () => {
    const colors = {
      student_loan: "bg-blue-100 text-blue-800",
      personal_loan: "bg-purple-100 text-purple-800",
      credit_card: "bg-red-100 text-red-800",
      family_friend: "bg-green-100 text-green-800",
      other: "bg-gray-100 text-gray-800",
    };
    return colors[debt.type] || colors.other;
  };

  const isUrgent = () => {
    if (!debt.due_date) return false;
    const dueDate = new Date(debt.due_date);
    const today = new Date();
    const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    return daysUntilDue <= 7;
  };

  const isPaidOff = () => {
    return debt.current_balance <= 0;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <CardTitle className="text-xl font-bold text-slate-900">
                  {debt.name}
                </CardTitle>
                {isUrgent() && (
                  <Badge
                    variant="destructive"
                    className="flex items-center gap-1"
                  >
                    <AlertTriangle className="w-3 h-3" />
                    Due Soon
                  </Badge>
                )}
              </div>
              <div className="flex gap-2">
                <Badge className={getTypeColor()}>
                  {debt.type.replace("_", " ")}
                </Badge>
                {debt.creditor && (
                  <Badge variant="outline">{debt.creditor}</Badge>
                )}
                {isPaidOff() && (
                  <Badge className="bg-green-100 text-green-800">
                    ✅ Paid Off
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" onClick={() => onEdit(debt)}>
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(debt)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-sm text-slate-500">Current Balance</p>
              <p className="text-lg font-bold text-red-600">
                {formatCurrency(debt.current_balance)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-500">Original Amount</p>
              <p className="text-lg font-bold text-slate-900">
                {formatCurrency(debt.original_amount)}
              </p>
            </div>
            {debt.minimum_payment && (
              <div className="text-center">
                <p className="text-sm text-slate-500">Min. Payment</p>
                <p className="text-lg font-bold text-blue-600">
                  {formatCurrency(debt.minimum_payment)}
                </p>
              </div>
            )}
            {debt.interest_rate && (
              <div className="text-center">
                <p className="text-sm text-slate-500">Interest Rate</p>
                <p className="text-lg font-bold text-orange-600">
                  {debt.interest_rate}%
                </p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-700">
                Payment Progress
              </span>
              <span className="text-sm font-bold text-slate-900">
                {getProgress().toFixed(1)}% paid
              </span>
            </div>
            <Progress value={getProgress()} className="h-3" />
            <p className="text-xs text-slate-500 text-center">
              {formatCurrency(debt.original_amount - debt.current_balance)} paid
              of {formatCurrency(debt.original_amount)}
            </p>
          </div>

          {debt.due_date && (
            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
              <Calendar className="w-4 h-4" />
              <span>
                Next payment due: {new Date(debt.due_date).toLocaleDateString()}
              </span>
            </div>
          )}

          {debt.notes && (
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-slate-700">{debt.notes}</p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              onClick={() => onMakePayment(debt)}
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              disabled={isPaidOff()}
            >
              <DollarSign className="w-4 h-4 mr-2" />
              {isPaidOff() ? "Paid Off" : "Make Payment"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
