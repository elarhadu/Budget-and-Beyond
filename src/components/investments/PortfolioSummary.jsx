import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Target } from "lucide-react";
import { formatCurrency } from "../shared/currencyUtils";
import { motion } from "framer-motion";

export default function PortfolioSummary({
  investments,
  currency,
  totalInvested,
  totalCurrentValue,
  totalGainLoss,
}) {
  const getPortfolioAllocation = () => {
    const allocation = {};
    investments.forEach((inv) => {
      const value =
        (inv.shares_owned || 0) *
        (inv.current_price || inv.average_cost_per_share || 0);
      const investmentType = inv.investment_type || "other";
      allocation[investmentType] = (allocation[investmentType] || 0) + value;
    });

    return Object.entries(allocation).map(([type, value]) => ({
      name: type.replace("_", " "),
      value,
      percentage: totalCurrentValue > 0 ? (value / totalCurrentValue) * 100 : 0,
    }));
  };

  const getTopPerformers = () => {
    return investments
      .map((inv) => {
        const invested =
          (inv.shares_owned || 0) * (inv.average_cost_per_share || 0);
        const current =
          (inv.shares_owned || 0) *
          (inv.current_price || inv.average_cost_per_share || 0);
        const gainLoss = current - invested;
        const percentage = invested > 0 ? (gainLoss / invested) * 100 : 0;

        return {
          ...inv,
          gainLoss,
          percentage,
        };
      })
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 3);
  };

  const allocationData = getPortfolioAllocation();
  const topPerformers = getTopPerformers();

  const colors = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444"];

  const gainLossPercentage =
    totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-blue-600" />
              Portfolio Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-600 font-medium">
                  Total Invested
                </p>
                <p className="text-lg font-bold text-blue-700">
                  {formatCurrency(totalInvested, currency)}
                </p>
              </div>

              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-xs text-purple-600 font-medium">
                  Current Value
                </p>
                <p className="text-lg font-bold text-purple-700">
                  {formatCurrency(totalCurrentValue, currency)}
                </p>
              </div>
            </div>

            <div
              className={`text-center p-4 rounded-lg border ${
                totalGainLoss >= 0
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                {totalGainLoss >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <p className="text-xs font-medium text-slate-600">
                  Total Gain/Loss
                </p>
              </div>
              <p
                className={`text-xl font-bold ${
                  totalGainLoss >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {totalGainLoss >= 0 ? "+" : ""}
                {formatCurrency(totalGainLoss, currency)}
              </p>
              <p
                className={`text-sm ${
                  totalGainLoss >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                ({gainLossPercentage >= 0 ? "+" : ""}
                {gainLossPercentage.toFixed(2)}%)
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Portfolio Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            {allocationData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={colors[index % colors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [
                      formatCurrency(value || 0, currency),
                      name || "Investment",
                    ]}
                    labelFormatter={(label) => `${label} Allocation`}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-500">No allocation data yet</p>
              </div>
            )}

            <div className="space-y-2 mt-4">
              {allocationData.map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: colors[index % colors.length] }}
                    />
                    <span className="capitalize">{item.name}</span>
                  </div>
                  <span className="font-medium">
                    {item.percentage.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-green-600" />
              Top Performers
            </CardTitle>
          </CardHeader>
          <CardContent>
            {topPerformers.length > 0 ? (
              <div className="space-y-3">
                {topPerformers.map((inv, index) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-slate-900 uppercase">
                        {inv.symbol}
                      </p>
                      <p className="text-xs text-slate-500">
                        {inv.company_name}
                      </p>
                    </div>
                    <div
                      className={`text-right ${
                        inv.gainLoss >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      <p className="font-bold text-sm">
                        {inv.gainLoss >= 0 ? "+" : ""}
                        {formatCurrency(inv.gainLoss, currency)}
                      </p>
                      <p className="text-xs">
                        ({inv.percentage >= 0 ? "+" : ""}
                        {inv.percentage.toFixed(1)}%)
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-500">No performance data yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
