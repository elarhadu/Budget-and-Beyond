class Debt {
  constructor(data = {}) {
    this.name = data.name || "";
    this.type = data.type || "student_loan";
    this.original_amount = data.original_amount || 0;
    this.current_balance = data.current_balance || 0;
    this.minimum_payment = data.minimum_payment || 0;
    this.interest_rate = data.interest_rate || 0;
    this.due_date = data.due_date || null;
    this.creditor = data.creditor || "";
    this.notes = data.notes || "";
    this.currency = data.currency || "USD";
    this.id = data.id;
    this.created_date = data.created_date || new Date().toISOString();
  }

  // Save debts to localStorage
  static saveDebts(debts, user = null) {
    const key = user ? user.getStorageKey("debts") : "fintrackr_debts";
    localStorage.setItem(key, JSON.stringify(debts));
  }

  // Load debts from localStorage
  static loadDebts(user = null) {
    const key = user ? user.getStorageKey("debts") : "fintrackr_debts";
    const debtsData = localStorage.getItem(key);
    if (debtsData) {
      return JSON.parse(debtsData).map((debtData) => new Debt(debtData));
    }
    return [];
  }

  static async list(orderBy = "-created_date", limit = null) {
    // Load debts from localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      return []; // Return empty array if no user is logged in
    }
    return Debt.loadDebts(user);
  }

  static async create(data) {
    // Create new debt and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to create debt");
    }
    const debt = new Debt({
      ...data,
      id: Date.now(),
      created_date: new Date().toISOString(),
    });

    const debts = Debt.loadDebts(user);
    debts.push(debt);
    Debt.saveDebts(debts, user);

    return debt;
  }

  static async update(id, data) {
    // Update debt and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to update debt");
    }
    const debts = Debt.loadDebts(user);
    const index = debts.findIndex((debt) => debt.id === id);
    if (index !== -1) {
      debts[index] = new Debt({ ...debts[index], ...data, id });
      Debt.saveDebts(debts, user);
      return debts[index];
    }
    return null;
  }

  static async delete(id) {
    // Delete debt and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to delete debt");
    }
    const debts = Debt.loadDebts(user);
    const filteredDebts = debts.filter((debt) => debt.id !== id);
    Debt.saveDebts(filteredDebts, user);
    return { success: true };
  }
}

export default Debt;
