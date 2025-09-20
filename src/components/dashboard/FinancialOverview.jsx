import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  PiggyBank,
  Target,
  Briefcase,
} from "lucide-react";
import { Badge } from "../ui/badge.jsx";
import { motion } from "framer-motion";

export default function FinancialOverview({
  netWorth,
  totalDebt,
  totalSavings,
  portfolioValue,
  budget,
  takeHomeIncome,
  currencyBreakdown = {},
}) {
  // Calculate total assets (savings + investments)
  const totalAssets = totalSavings + portfolioValue;
  const formatCurrency = (amount, currency = "USD") => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(amount);
  };

  const getCurrencyDisplay = (amount, currencyData) => {
    if (!currencyData || Object.keys(currencyData).length === 0) {
      return formatCurrency(amount, "USD");
    }

    // If there's only one currency, show it normally
    const currencies = Object.keys(currencyData);
    if (currencies.length === 1) {
      return formatCurrency(amount, currencies[0]);
    }

    // If multiple currencies, show breakdown
    return (
      <div className="text-sm">
        <div className="font-bold">{formatCurrency(amount, "USD")}</div>
        <div className="text-xs text-slate-500 mt-1">
          {currencies.map((currency) => (
            <div key={currency}>
              {formatCurrency(currencyData[currency], currency)}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const getNetWorthTrend = () => {
    return netWorth >= 0 ? "positive" : "negative";
  };

  // Calculate assets breakdown for currency display
  const getAssetsBreakdown = () => {
    const assetsBreakdown = {};
    if (currencyBreakdown.savings) {
      Object.keys(currencyBreakdown.savings).forEach((currency) => {
        assetsBreakdown[currency] =
          (assetsBreakdown[currency] || 0) +
          currencyBreakdown.savings[currency];
      });
    }
    if (currencyBreakdown.investments) {
      Object.keys(currencyBreakdown.investments).forEach((currency) => {
        assetsBreakdown[currency] =
          (assetsBreakdown[currency] || 0) +
          currencyBreakdown.investments[currency];
      });
    }
    return assetsBreakdown;
  };

  const stats = [
    {
      title: "Take-Home Income",
      value: getCurrencyDisplay(takeHomeIncome || 0, currencyBreakdown.income),
      icon: Briefcase,
      trend: "positive",
      gradient: "from-indigo-500 to-blue-600",
      description: "Monthly Net Income",
    },
    {
      title: "Total Assets",
      value: getCurrencyDisplay(totalAssets, getAssetsBreakdown()),
      icon: Target,
      trend: "positive",
      gradient: "from-emerald-500 to-teal-600",
      description: "Savings + Investments",
    },
    {
      title: "Total Debt",
      value: getCurrencyDisplay(totalDebt, currencyBreakdown.debt),
      icon: CreditCard,
      trend: "negative",
      gradient: "from-red-500 to-pink-600",
      description: "Money You Owe",
    },
    {
      title: "Net Worth",
      value: getCurrencyDisplay(netWorth, currencyBreakdown.netWorth),
      icon: DollarSign,
      trend: getNetWorthTrend(),
      gradient:
        netWorth >= 0
          ? "from-blue-500 to-purple-600"
          : "from-red-500 to-orange-500",
      description: "Assets - Debt",
    },
    {
      title: "Savings",
      value: getCurrencyDisplay(totalSavings, currencyBreakdown.savings),
      icon: PiggyBank,
      trend: "positive",
      gradient: "from-green-500 to-emerald-600",
      description: "Cash Savings",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="relative overflow-hidden border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-5`}
            />
            <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
              <CardTitle className="text-sm font-medium text-slate-600">
                {stat.title}
              </CardTitle>
              <div
                className={`p-2 rounded-xl bg-gradient-to-r ${stat.gradient} bg-opacity-10`}
              >
                <stat.icon
                  className={`h-4 w-4 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                />
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </div>
                <Badge
                  variant={
                    stat.trend === "positive" ? "default" : "destructive"
                  }
                  className="ml-2"
                >
                  {stat.trend === "positive" ? (
                    <TrendingUp className="w-3 h-3 mr-1" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1" />
                  )}
                  {stat.trend === "positive" ? "Good" : "Focus Area"}
                </Badge>
              </div>
              {stat.description && (
                <p className="text-xs text-slate-500 mt-2">
                  {stat.description}
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
