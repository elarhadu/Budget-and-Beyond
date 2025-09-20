class SavingsGoal {
  constructor(data = {}) {
    this.name = data.name || "";
    this.target_amount = data.target_amount || 0;
    this.current_amount = data.current_amount || 0;
    this.target_date = data.target_date || null;
    this.category = data.category || "general";
    this.notes = data.notes || "";
    this.currency = data.currency || "USD";
    this.id = data.id;
    this.created_date = data.created_date || new Date().toISOString();
  }

  // Save savings goals to localStorage
  static saveSavingsGoals(goals, user = null) {
    const key = user
      ? user.getStorageKey("savings_goals")
      : "fintrackr_savings_goals";
    localStorage.setItem(key, JSON.stringify(goals));
  }

  // Load savings goals from localStorage
  static loadSavingsGoals(user = null) {
    const key = user
      ? user.getStorageKey("savings_goals")
      : "fintrackr_savings_goals";
    const goalsData = localStorage.getItem(key);
    if (goalsData) {
      return JSON.parse(goalsData).map((goalData) => new SavingsGoal(goalData));
    }
    return [];
  }

  static async list(orderBy = "-created_date", limit = null) {
    // Load savings goals from localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      return []; // Return empty array if no user is logged in
    }
    return SavingsGoal.loadSavingsGoals(user);
  }

  static async create(data) {
    // Create new savings goal and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to create savings goal");
    }
    const savingsGoal = new SavingsGoal({
      ...data,
      id: Date.now(),
      created_date: new Date().toISOString(),
    });

    const goals = SavingsGoal.loadSavingsGoals(user);
    goals.push(savingsGoal);
    SavingsGoal.saveSavingsGoals(goals, user);

    return savingsGoal;
  }

  static async update(id, data) {
    // Update savings goal and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to update savings goal");
    }
    const goals = SavingsGoal.loadSavingsGoals(user);
    const index = goals.findIndex((goal) => goal.id === id);
    if (index !== -1) {
      goals[index] = new SavingsGoal({ ...goals[index], ...data, id });
      SavingsGoal.saveSavingsGoals(goals, user);
      return goals[index];
    }
    return null;
  }

  static async delete(id) {
    // Delete savings goal and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to delete savings goal");
    }
    const goals = SavingsGoal.loadSavingsGoals(user);
    const filteredGoals = goals.filter((goal) => goal.id !== id);
    SavingsGoal.saveSavingsGoals(filteredGoals, user);
    return { success: true };
  }
}

export default SavingsGoal;
