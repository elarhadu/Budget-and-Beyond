import React, { useState, useEffect } from "react";
import { Budget } from "../entities/all.js";
import User from "../entities/User.js";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card.jsx";
import { Input } from "../components/ui/input.jsx";
import { Button } from "../components/ui/button.jsx";
import { Label } from "../components/ui/label.jsx";
import { Progress } from "../components/ui/progress.jsx";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Calculator,
  Save,
  TrendingUp,
  Calendar,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { formatCurrency } from "../components/shared/currencyUtils"; // Updated import path
import CurrencySelector from "../components/shared/CurrencySelector";
import BudgetSubcategories from "../components/budget/BudgetSubcategories";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select.jsx";

export default function BudgetPlanner() {
  const [budget, setBudget] = useState({
    monthly_income: "",
    debt_percentage: 35,
    savings_percentage: 20,
    living_expenses_percentage: 35,
    investment_percentage: 10,
    currency: "USD",
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
  });
  const [existingBudget, setExistingBudget] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [budgetHistory, setBudgetHistory] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [selectedMonth, selectedYear]);

  const loadData = async () => {
    try {
      const [currentUser, budgets] = await Promise.all([
        User.me(),
        Budget.list(),
      ]);

      setUser(currentUser);
      setBudgetHistory(budgets);

      // Find budget for selected month/year
      const currentBudget = budgets.find(
        (b) => b.month === selectedMonth && b.year === selectedYear
      );

      if (currentBudget) {
        setExistingBudget(currentBudget);
        setBudget(currentBudget);
      } else {
        // Reset to default values for new month/year
        setExistingBudget(null);
        setBudget({
          monthly_income: "",
          debt_percentage: 35,
          savings_percentage: 20,
          living_expenses_percentage: 35,
          investment_percentage: 10,
          currency: currentUser?.preferred_currency || "USD",
          month: selectedMonth,
          year: selectedYear,
        });
      }
    } catch (error) {
      console.error("Error loading budget data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const budgetData = {
        ...budget,
        monthly_income: parseFloat(budget.monthly_income) || 0,
      };

      if (existingBudget) {
        await Budget.update(existingBudget.id, budgetData);
      } else {
        await Budget.create(budgetData);
      }

      loadData();
    } catch (error) {
      console.error("Error saving budget:", error);
    }
  };

  const handleUpdateBudget = async (updates) => {
    const updatedBudget = { ...budget, ...updates };
    setBudget(updatedBudget);

    // Save to localStorage if there's an existing budget
    if (existingBudget) {
      try {
        await Budget.update(existingBudget.id, updatedBudget);
      } catch (error) {
        console.error("Error updating budget:", error);
      }
    }
  };

  const handleCurrencyChange = async (newCurrency) => {
    try {
      await User.updateMyUserData({
        preferred_currency: newCurrency,
        currency_symbol:
          newCurrency === "GBP"
            ? "£"
            : newCurrency === "CAD"
            ? "C$"
            : newCurrency === "GHS"
            ? "₵"
            : "$",
      });
      setUser((prev) => ({ ...prev, preferred_currency: newCurrency }));
    } catch (error) {
      console.error("Error updating currency:", error);
    }
  };

  const handlePercentageChange = (field, value) => {
    const numValue = Math.max(0, Math.min(100, parseFloat(value) || 0));
    setBudget((prev) => ({ ...prev, [field]: numValue }));
  };

  const getTotalPercentage = () => {
    return (
      budget.debt_percentage +
      budget.savings_percentage +
      budget.living_expenses_percentage +
      budget.investment_percentage
    );
  };

  const getPreviousMonthBudget = () => {
    let prevMonth = selectedMonth - 1;
    let prevYear = selectedYear;

    if (prevMonth === 0) {
      prevMonth = 12;
      prevYear = selectedYear - 1;
    }

    return budgetHistory.find(
      (b) => b.month === prevMonth && b.year === prevYear
    );
  };

  const getBudgetComparison = () => {
    const previousBudget = getPreviousMonthBudget();
    if (!previousBudget || !budget.monthly_income) return null;

    const currentIncome = parseFloat(budget.monthly_income);
    const previousIncome = parseFloat(previousBudget.monthly_income);

    if (previousIncome === 0) return null;

    const difference = currentIncome - previousIncome;
    const percentageChange = (difference / previousIncome) * 100;

    return {
      difference,
      percentageChange,
      isIncrease: difference > 0,
    };
  };

  const getMonthlyAllocations = () => {
    const monthlyIncome = parseFloat(budget.monthly_income) || 0;
    return {
      debt: (monthlyIncome * budget.debt_percentage) / 100,
      savings: (monthlyIncome * budget.savings_percentage) / 100,
      living: (monthlyIncome * budget.living_expenses_percentage) / 100,
      investment: (monthlyIncome * budget.investment_percentage) / 100,
      total: monthlyIncome,
    };
  };

  const allocations = getMonthlyAllocations();
  const totalPercentage = getTotalPercentage();
  const currency = user?.preferred_currency || "USD";

  const pieData = [
    { name: "Debt Payments", value: budget.debt_percentage, color: "#ef4444" },
    { name: "Savings", value: budget.savings_percentage, color: "#10b981" },
    {
      name: "Living Expenses",
      value: budget.living_expenses_percentage,
      color: "#3b82f6",
    },
    {
      name: "Investments",
      value: budget.investment_percentage,
      color: "#8b5cf6",
    },
  ];

  const barData = [
    { name: "Debt", amount: allocations.debt, color: "#ef4444" },
    { name: "Savings", amount: allocations.savings, color: "#10b981" },
    { name: "Living", amount: allocations.living, color: "#3b82f6" },
    { name: "Investments", amount: allocations.investment, color: "#8b5cf6" },
  ];

  if (loading) {
    return (
      <div className="p-8 max-w-6xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid gap-6">
            <div className="h-64 bg-gray-200 rounded-xl"></div>
            <div className="h-32 bg-gray-200 rounded-xl"></div>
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
            <h1 className="text-3xl font-bold text-slate-900">
              Budget Planner
            </h1>
            <p className="text-slate-600 mt-1">
              Plan your financial allocations
            </p>
          </div>

          {/* Month/Year Selector */}
          <div className="flex items-center gap-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-200">
            <Calendar className="w-5 h-5 text-blue-600" />
            <div className="flex items-center gap-2">
              <Select
                value={selectedMonth.toString()}
                onValueChange={(value) => setSelectedMonth(parseInt(value))}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 12 }, (_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()}>
                      {new Date(0, i).toLocaleString("default", {
                        month: "long",
                      })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={selectedYear.toString()}
                onValueChange={(value) => setSelectedYear(parseInt(value))}
              >
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 5 }, (_, i) => {
                    const year = new Date().getFullYear() - 2 + i;
                    return (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
          </div>
          <CurrencySelector
            value={currency}
            onValueChange={handleCurrencyChange}
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-blue-600" />
                Monthly Budget Setup
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="income">Monthly Income</Label>
                <Input
                  id="income"
                  type="number"
                  step="0.01"
                  value={budget.monthly_income}
                  onChange={(e) =>
                    setBudget((prev) => ({
                      ...prev,
                      monthly_income: e.target.value,
                    }))
                  }
                  placeholder="Enter your monthly income"
                />
                {budget.monthly_income && (
                  <p className="text-sm text-slate-500">
                    Annual:{" "}
                    {formatCurrency(
                      parseFloat(budget.monthly_income) * 12,
                      currency
                    )}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="debt">Debt Payments (%)</Label>
                  <Input
                    id="debt"
                    type="number"
                    min="0"
                    max="100"
                    value={budget.debt_percentage}
                    onChange={(e) =>
                      handlePercentageChange("debt_percentage", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="savings">Savings (%)</Label>
                  <Input
                    id="savings"
                    type="number"
                    min="0"
                    max="100"
                    value={budget.savings_percentage}
                    onChange={(e) =>
                      handlePercentageChange(
                        "savings_percentage",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="living">Living Expenses (%)</Label>
                  <Input
                    id="living"
                    type="number"
                    min="0"
                    max="100"
                    value={budget.living_expenses_percentage}
                    onChange={(e) =>
                      handlePercentageChange(
                        "living_expenses_percentage",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="investment">Investments (%)</Label>
                  <Input
                    id="investment"
                    type="number"
                    min="0"
                    max="100"
                    value={budget.investment_percentage}
                    onChange={(e) =>
                      handlePercentageChange(
                        "investment_percentage",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total Allocation:</span>
                  <span
                    className={`font-bold ${
                      totalPercentage === 100
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {totalPercentage}%
                  </span>
                </div>
                <Progress
                  value={totalPercentage}
                  className={`h-3 ${totalPercentage > 100 ? "bg-red-100" : ""}`}
                />
                {totalPercentage !== 100 && (
                  <p className="text-sm text-amber-600">
                    {totalPercentage > 100
                      ? "Over-allocated! Reduce percentages."
                      : "Under-allocated. Consider allocating the remaining."}
                  </p>
                )}
              </div>

              <Button
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                disabled={totalPercentage !== 100 || !budget.monthly_income}
              >
                <Save className="w-4 h-4 mr-2" />
                {existingBudget ? "Update Budget" : "Save Budget"}
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {/* Allocation Tiles */}
            {budget.monthly_income && (
              <div className="grid grid-cols-2 gap-4">
                <Card className="border-0 shadow-lg bg-red-50/80 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-red-600 font-medium">
                          Debt Payments
                        </p>
                        <p className="text-lg font-bold text-red-700">
                          {formatCurrency(allocations.debt, currency)}
                        </p>
                        <p className="text-xs text-red-500">
                          {budget.debt_percentage}%
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-red-600 font-bold">
                          {budget.debt_percentage}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-green-50/80 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-green-600 font-medium">
                          Savings
                        </p>
                        <p className="text-lg font-bold text-green-700">
                          {formatCurrency(allocations.savings, currency)}
                        </p>
                        <p className="text-xs text-green-500">
                          {budget.savings_percentage}%
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 font-bold">
                          {budget.savings_percentage}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-blue-50/80 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-blue-600 font-medium">
                          Living Expenses
                        </p>
                        <p className="text-lg font-bold text-blue-700">
                          {formatCurrency(allocations.living, currency)}
                        </p>
                        <p className="text-xs text-blue-500">
                          {budget.living_expenses_percentage}%
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold">
                          {budget.living_expenses_percentage}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-purple-50/80 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-purple-600 font-medium">
                          Investments
                        </p>
                        <p className="text-lg font-bold text-purple-700">
                          {formatCurrency(allocations.investment, currency)}
                        </p>
                        <p className="text-xs text-purple-500">
                          {budget.investment_percentage}%
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-purple-600 font-bold">
                          {budget.investment_percentage}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Budget Comparison */}
            {budget.monthly_income && getBudgetComparison() && (
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Budget Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm text-slate-600">
                        vs Previous Month
                      </p>
                      <p className="text-lg font-semibold text-slate-900">
                        {new Date(
                          selectedYear,
                          selectedMonth - 2
                        ).toLocaleString("default", { month: "long" })}{" "}
                        {selectedMonth === 1 ? selectedYear - 1 : selectedYear}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-lg font-bold ${
                          getBudgetComparison().isIncrease
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {getBudgetComparison().isIncrease ? "+" : ""}
                        {formatCurrency(
                          getBudgetComparison().difference,
                          currency
                        )}
                      </p>
                      <p
                        className={`text-sm ${
                          getBudgetComparison().isIncrease
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      >
                        {getBudgetComparison().isIncrease ? "+" : ""}
                        {getBudgetComparison().percentageChange.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Budget Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card> */}

            {/* <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Monthly Allocations</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => formatCurrency(value, currency)}
                    />
                    <Bar dataKey="amount" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card> */}
          </div>
        </div>

        {/* {budget.monthly_income && (
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Monthly Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-red-50 rounded-xl">
                  <p className="text-sm text-red-600 font-medium">
                    Debt Payments
                  </p>
                  <p className="text-xl font-bold text-red-700">
                    {formatCurrency(allocations.debt, currency)}
                  </p>
                  <p className="text-xs text-red-500">
                    {budget.debt_percentage}% of income
                  </p>
                </div>

                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <p className="text-sm text-green-600 font-medium">Savings</p>
                  <p className="text-xl font-bold text-green-700">
                    {formatCurrency(allocations.savings, currency)}
                  </p>
                  <p className="text-xs text-green-500">
                    {budget.savings_percentage}% of income
                  </p>
                </div>

                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <p className="text-sm text-blue-600 font-medium">
                    Living Expenses
                  </p>
                  <p className="text-xl font-bold text-blue-700">
                    {formatCurrency(allocations.living, currency)}
                  </p>
                  <p className="text-xs text-blue-500">
                    {budget.living_expenses_percentage}% of income
                  </p>
                </div>

                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <p className="text-sm text-purple-600 font-medium">
                    Investments
                  </p>
                  <p className="text-xl font-bold text-purple-700">
                    {formatCurrency(allocations.investment, currency)}
                  </p>
                  <p className="text-xs text-purple-500">
                    {budget.investment_percentage}% of income
                  </p>
                </div>
              </div>
            </CardContent>
          </Card> */}
        {/* )} */}

        {/* Budget Subcategories */}
        {budget.monthly_income && (
          <BudgetSubcategories
            budget={budget}
            onUpdateBudget={handleUpdateBudget}
            currency={currency}
          />
        )}
      </div>
    </div>
  );
}
