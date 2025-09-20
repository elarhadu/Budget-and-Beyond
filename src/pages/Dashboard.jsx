import React, { useState, useEffect } from "react";
import {
  Debt,
  Budget,
  SavingsGoal,
  Investment,
  Payment,
} from "../entities/all.js";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card.jsx";
import { Progress } from "../components/ui/progress.jsx";
import { Badge } from "../components/ui/badge.jsx";
import { Button } from "../components/ui/button.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select.jsx";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  PiggyBank,
  Target,
  Calendar,
  Filter,
} from "lucide-react";
import { motion } from "framer-motion";

import FinancialOverview from "../components/dashboard/FinancialOverview";
import DebtSummary from "../components/dashboard/DebtSummary";
import SavingsProgress from "../components/dashboard/SavingsProgress";
import RecentActivity from "../components/dashboard/RecentActivity";

export default function Dashboard() {
  const [debts, setDebts] = useState([]);
  const [budget, setBudget] = useState(null);
  const [savingsGoals, setSavingsGoals] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [allBudgets, setAllBudgets] = useState([]);

  // Note: The outline provided both an import for formatCurrency and a local definition.
  // To avoid a redeclaration error and ensure the specific logic with user?.preferred_currency
  // is applied as per the outline's definition, we are implementing the local function
  // and omitting the conflicting import. If user data is to be used, 'user' would need
  // to be fetched or passed into this component. For now, it defaults to 'USD'.
  const formatCurrency = (amount) => {
    // 'user' is not defined in this component's scope, so it will be undefined,
    // and 'preferred_currency' will fallback to 'USD'.
    // If user data needs to be integrated, 'user' should be fetched and managed by the component state or context.
    const user = undefined; // Placeholder for potential user object
    const userCurrency = user?.preferred_currency || "USD";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: userCurrency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount || 0);
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    if (selectedMonth && selectedYear) {
      loadDashboardData();
    }
  }, [selectedMonth, selectedYear]);

  const loadDashboardData = async () => {
    try {
      const [
        debtsData,
        budgetsData,
        savingsData,
        investmentsData,
        paymentsData,
      ] = await Promise.all([
        Debt.list("-created_date"),
        Budget.list("-year"),
        SavingsGoal.list("-created_date"),
        Investment.list("-created_date"),
        Payment.list("-payment_date", 5),
      ]);

      setDebts(debtsData);
      setAllBudgets(budgetsData);

      // Find budget for selected month/year
      const currentBudget = budgetsData.find(
        (b) => b.month === selectedMonth && b.year === selectedYear
      );
      setBudget(currentBudget || null);

      setSavingsGoals(savingsData);
      setInvestments(investmentsData);
      setRecentPayments(paymentsData);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalDebt = () => {
    return debts.reduce(
      (total, debt) => total + (debt.current_balance || 0),
      0
    );
  };

  const calculateTotalSavings = () => {
    return savingsGoals.reduce(
      (total, goal) => total + (goal.current_amount || 0),
      0
    );
  };

  const calculatePortfolioValue = () => {
    return investments.reduce(
      (total, inv) =>
        total +
        (inv.shares_owned || 0) *
          (inv.current_price || inv.average_cost_per_share || 0),
      0
    );
  };

  const getNetWorth = () => {
    const totalDebt = calculateTotalDebt();
    const totalSavings = calculateTotalSavings();
    const portfolioValue = calculatePortfolioValue();
    return totalSavings + portfolioValue - totalDebt;
  };

  const getPreviousMonthBudget = () => {
    let prevMonth = selectedMonth - 1;
    let prevYear = selectedYear;

    if (prevMonth === 0) {
      prevMonth = 12;
      prevYear = selectedYear - 1;
    }

    return allBudgets.find((b) => b.month === prevMonth && b.year === prevYear);
  };

  const getBudgetComparison = () => {
    const currentBudget = budget;
    const previousBudget = getPreviousMonthBudget();

    if (!currentBudget || !previousBudget) {
      return null;
    }

    return {
      income: {
        current: currentBudget.monthly_income || 0,
        previous: previousBudget.monthly_income || 0,
        change:
          (currentBudget.monthly_income || 0) -
          (previousBudget.monthly_income || 0),
      },
      livingExpenses: {
        current:
          ((currentBudget.monthly_income || 0) *
            (currentBudget.living_expenses_percentage || 0)) /
          100,
        previous:
          ((previousBudget.monthly_income || 0) *
            (previousBudget.living_expenses_percentage || 0)) /
          100,
        change: 0, // Will be calculated
      },
    };
  };

  const calculateCurrencyBreakdown = () => {
    // Calculate debt by currency
    const debtByCurrency = {};
    debts.forEach((debt) => {
      const currency = debt.currency || "USD";
      debtByCurrency[currency] =
        (debtByCurrency[currency] || 0) + (debt.current_balance || 0);
    });

    // Calculate savings by currency
    const savingsByCurrency = {};
    savingsGoals.forEach((goal) => {
      const currency = goal.currency || "USD";
      savingsByCurrency[currency] =
        (savingsByCurrency[currency] || 0) + (goal.current_amount || 0);
    });

    // Calculate investments by currency
    const investmentsByCurrency = {};
    investments.forEach((inv) => {
      const currency = inv.currency || "USD";
      const value =
        (inv.shares_owned || 0) *
        (inv.current_price || inv.average_cost_per_share || 0);
      investmentsByCurrency[currency] =
        (investmentsByCurrency[currency] || 0) + value;
    });

    // Calculate net worth by currency
    const netWorthByCurrency = {};
    const allCurrencies = new Set([
      ...Object.keys(debtByCurrency),
      ...Object.keys(savingsByCurrency),
      ...Object.keys(investmentsByCurrency),
    ]);

    allCurrencies.forEach((currency) => {
      const debt = debtByCurrency[currency] || 0;
      const savings = savingsByCurrency[currency] || 0;
      const investments = investmentsByCurrency[currency] || 0;
      netWorthByCurrency[currency] = savings + investments - debt;
    });

    return {
      debt: debtByCurrency,
      savings: savingsByCurrency,
      investments: investmentsByCurrency,
      netWorth: netWorthByCurrency,
    };
  };

  if (loading) {
    return (
      <div className="p-8 space-y-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="pb-2">
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    );
  }

  const netWorth = getNetWorth();

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Financial Dashboard
          </h1>
          <p className="text-slate-600">
            Track your journey to financial freedom
          </p>

          {/* Date Filter */}
          <Card className="max-w-md mx-auto">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-medium text-slate-700">
                    Viewing:
                  </span>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Select
                    value={selectedMonth.toString()}
                    onValueChange={(value) => setSelectedMonth(parseInt(value))}
                  >
                    <SelectTrigger className="w-full sm:w-32 min-w-0">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 12 }, (_, i) => {
                        const month = i + 1;
                        const monthName = new Date(2024, i).toLocaleString(
                          "default",
                          { month: "long" }
                        );
                        return (
                          <SelectItem key={month} value={month.toString()}>
                            {monthName}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>

                  <Select
                    value={selectedYear.toString()}
                    onValueChange={(value) => setSelectedYear(parseInt(value))}
                  >
                    <SelectTrigger className="w-20 min-w-0 flex-shrink-0">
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

              {budget ? (
                <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
                  <Filter className="w-3 h-3" />
                  Budget data available for this month
                </div>
              ) : (
                <div className="mt-2 text-xs text-amber-600 flex items-center gap-1">
                  <Filter className="w-3 h-3" />
                  No budget data for this month
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <FinancialOverview
          netWorth={netWorth}
          totalDebt={calculateTotalDebt()}
          totalSavings={calculateTotalSavings()}
          portfolioValue={calculatePortfolioValue()}
          budget={budget}
          takeHomeIncome={budget?.monthly_income || 0}
          currencyBreakdown={calculateCurrencyBreakdown()}
        />

        {/* Budget Comparison */}
        {getBudgetComparison() && (
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Month-over-Month Comparison
              </CardTitle>
              <p className="text-sm text-slate-500">
                Comparing{" "}
                {new Date(2024, selectedMonth - 1).toLocaleString("default", {
                  month: "long",
                })}{" "}
                {selectedYear} with{" "}
                {new Date(2024, selectedMonth - 2).toLocaleString("default", {
                  month: "long",
                })}{" "}
                {selectedMonth === 1 ? selectedYear - 1 : selectedYear}
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-slate-800">
                    Monthly Income
                  </h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">
                      Current Month
                    </span>
                    <span className="font-bold text-slate-900">
                      {formatCurrency(getBudgetComparison().income.current)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">
                      Previous Month
                    </span>
                    <span className="font-medium text-slate-700">
                      {formatCurrency(getBudgetComparison().income.previous)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm font-medium text-slate-800">
                      Change
                    </span>
                    <span
                      className={`font-bold ${
                        getBudgetComparison().income.change >= 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {getBudgetComparison().income.change >= 0 ? "+" : ""}
                      {formatCurrency(getBudgetComparison().income.change)}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-slate-800">
                    Living Expenses Budget
                  </h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">
                      Current Month
                    </span>
                    <span className="font-bold text-slate-900">
                      {formatCurrency(
                        getBudgetComparison().livingExpenses.current
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">
                      Previous Month
                    </span>
                    <span className="font-medium text-slate-700">
                      {formatCurrency(
                        getBudgetComparison().livingExpenses.previous
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm font-medium text-slate-800">
                      Change
                    </span>
                    <span
                      className={`font-bold ${
                        getBudgetComparison().livingExpenses.current -
                          getBudgetComparison().livingExpenses.previous >=
                        0
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {getBudgetComparison().livingExpenses.current -
                        getBudgetComparison().livingExpenses.previous >=
                      0
                        ? "+"
                        : ""}
                      {formatCurrency(
                        getBudgetComparison().livingExpenses.current -
                          getBudgetComparison().livingExpenses.previous
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <DebtSummary debts={debts} />
            <RecentActivity payments={recentPayments} debts={debts} />
          </div>

          <div className="space-y-6">
            <SavingsProgress goals={savingsGoals} />
          </div>
        </div>
      </div>
    </div>
  );
}
