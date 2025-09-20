export const createPageUrl = (pageName) => {
  const urlMap = {
    Dashboard: "/dashboard",
    DebtManager: "/debt-manager",
    BudgetPlanner: "/budget-planner",
    SavingsGoal: "/savings-goals",
    SavingsGoals: "/savings-goals", // Keep both for compatibility
    Investments: "/investments",
  };

  return urlMap[pageName] || "/";
};
