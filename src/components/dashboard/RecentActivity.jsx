import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card.jsx";
import { Badge } from "../ui/badge.jsx";
import { Activity, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

export default function RecentActivity({ payments, debts }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const getDebtName = (debtId) => {
    const debt = debts.find((d) => d.id === debtId);
    return debt?.name || "Unknown Debt";
  };

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          <span className="text-xl font-bold text-slate-900">
            Recent Activity
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {payments.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-slate-500">No recent payments</p>
            <p className="text-sm text-slate-400">
              Make your first payment to see activity
            </p>
          </div>
        ) : (
          payments.map((payment, index) => (
            <motion.div
              key={payment.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-full">
                  <ArrowDown className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">
                    {getDebtName(payment.debt_id)}
                  </p>
                  <p className="text-sm text-slate-500">
                    {new Date(payment.payment_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">
                  {formatCurrency(payment.amount)}
                </p>
                <Badge variant="outline" className="text-xs">
                  {payment.payment_method?.replace("_", " ") || "Unknown"}
                </Badge>
              </div>
            </motion.div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
