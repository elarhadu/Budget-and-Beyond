import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import { Button } from "../ui/button.jsx";
import { Badge } from "../ui/badge.jsx";
import { Edit, TrendingUp, TrendingDown, Calendar, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { formatCurrency } from "../shared/currencyUtils";

export default function InvestmentCard({ investment, onEdit, onDelete }) {
  const getTotalInvested = () => {
    return (
      (investment.shares_owned || 0) * (investment.average_cost_per_share || 0)
    );
  };

  const getCurrentValue = () => {
    return (
      (investment.shares_owned || 0) *
      (investment.current_price || investment.average_cost_per_share || 0)
    );
  };

  const getGainLoss = () => {
    return getCurrentValue() - getTotalInvested();
  };

  const getGainLossPercentage = () => {
    if (getTotalInvested() === 0) return 0;
    return (getGainLoss() / getTotalInvested()) * 100;
  };

  const getTypeColor = () => {
    const colors = {
      stock: "bg-blue-100 text-blue-800",
      etf: "bg-green-100 text-green-800",
      mutual_fund: "bg-purple-100 text-purple-800",
      bond: "bg-gray-100 text-gray-800",
      crypto: "bg-orange-100 text-orange-800",
    };
    return colors[investment.investment_type] || colors.stock;
  };

  const gainLoss = getGainLoss();
  const gainLossPercentage = getGainLossPercentage();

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
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg font-bold text-slate-900 uppercase">
                  {investment.symbol}
                </CardTitle>
                <Badge className={getTypeColor()}>
                  {(investment.investment_type || "other").replace("_", " ")}
                </Badge>
              </div>
              {investment.company_name && (
                <p className="text-sm text-slate-600">
                  {investment.company_name}
                </p>
              )}
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(investment)}
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(investment)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-xs text-slate-500">Shares</p>
              <p className="text-lg font-bold text-slate-900">
                {investment.shares_owned}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Avg. Cost</p>
              <p className="text-lg font-bold text-slate-900">
                {formatCurrency(
                  investment.average_cost_per_share,
                  investment.currency
                )}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Total Invested:</span>
              <span className="font-bold text-slate-900">
                {formatCurrency(getTotalInvested(), investment.currency)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Current Value:</span>
              <span className="font-bold text-blue-600">
                {formatCurrency(getCurrentValue(), investment.currency)}
              </span>
            </div>

            {investment.current_price && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Current Price:</span>
                <span className="font-bold text-slate-900">
                  {formatCurrency(
                    investment.current_price,
                    investment.currency
                  )}
                </span>
              </div>
            )}
          </div>

          <div className="border-t pt-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Gain/Loss:</span>
              <div className="flex items-center gap-2">
                {gainLoss >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <div
                  className={`text-right ${
                    gainLoss >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  <p className="font-bold">
                    {gainLoss >= 0 ? "+" : ""}
                    {formatCurrency(gainLoss, investment.currency)}
                  </p>
                  <p className="text-xs">
                    ({gainLossPercentage >= 0 ? "+" : ""}
                    {gainLossPercentage.toFixed(2)}%)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {investment.purchase_date && (
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-2 rounded">
              <Calendar className="w-3 h-3" />
              <span>
                Purchased:{" "}
                {new Date(investment.purchase_date).toLocaleDateString()}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
