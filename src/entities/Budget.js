class Budget {
  constructor(data = {}) {
    this.monthly_income = data.monthly_income || 0;
    this.debt_percentage = data.debt_percentage || 30;
    this.savings_percentage = data.savings_percentage || 20;
    this.living_expenses_percentage = data.living_expenses_percentage || 40;
    this.investment_percentage = data.investment_percentage || 10;
    this.currency = data.currency || "USD";
    this.month = data.month || new Date().getMonth() + 1;
    this.year = data.year || new Date().getFullYear();
    this.id = data.id;
    this.created_date = data.created_date || new Date().toISOString();
    this.subcategories = data.subcategories || [];
  }

  // Save budgets to localStorage
  static saveBudgets(budgets, user = null) {
    const key = user ? user.getStorageKey("budgets") : "fintrackr_budgets";
    localStorage.setItem(key, JSON.stringify(budgets));
  }

  // Load budgets from localStorage
  static loadBudgets(user = null) {
    const key = user ? user.getStorageKey("budgets") : "fintrackr_budgets";
    const budgetsData = localStorage.getItem(key);
    if (budgetsData) {
      return JSON.parse(budgetsData).map(
        (budgetData) => new Budget(budgetData)
      );
    }
    return [];
  }

  static async list(orderBy = "-created_date", limit = null) {
    // Load budgets from localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      return []; // Return empty array if no user is logged in
    }
    return Budget.loadBudgets(user);
  }

  static async create(data) {
    // Create new budget and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to create budget");
    }
    const budget = new Budget({
      ...data,
      id: Date.now(),
      created_date: new Date().toISOString(),
    });

    const budgets = Budget.loadBudgets(user);
    budgets.push(budget);
    Budget.saveBudgets(budgets, user);

    return budget;
  }

  static async update(id, data) {
    // Update budget and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to update budget");
    }
    const budgets = Budget.loadBudgets(user);
    const index = budgets.findIndex((budget) => budget.id === id);
    if (index !== -1) {
      budgets[index] = new Budget({ ...budgets[index], ...data, id });
      Budget.saveBudgets(budgets, user);
      return budgets[index];
    }
    return null;
  }

  static async delete(id) {
    // Delete budget and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to delete budget");
    }
    const budgets = Budget.loadBudgets(user);
    const filteredBudgets = budgets.filter((budget) => budget.id !== id);
    Budget.saveBudgets(filteredBudgets, user);
    return { success: true };
  }
}

export default Budget;
