class Investment {
  constructor(data = {}) {
    this.symbol = data.symbol || "";
    this.name = data.name || "";
    this.shares_owned = data.shares_owned || 0;
    this.average_cost_per_share = data.average_cost_per_share || 0;
    this.current_price = data.current_price || 0;
    this.total_invested = data.total_invested || 0;
    this.current_value = data.current_value || 0;
    this.gain_loss = data.gain_loss || 0;
    this.gain_loss_percentage = data.gain_loss_percentage || 0;
    this.currency = data.currency || "USD";
    this.id = data.id;
    this.created_date = data.created_date || new Date().toISOString();
  }

  // Save investments to localStorage
  static saveInvestments(investments, user = null) {
    const key = user
      ? user.getStorageKey("investments")
      : "fintrackr_investments";
    localStorage.setItem(key, JSON.stringify(investments));
  }

  // Load investments from localStorage
  static loadInvestments(user = null) {
    const key = user
      ? user.getStorageKey("investments")
      : "fintrackr_investments";
    const investmentsData = localStorage.getItem(key);
    if (investmentsData) {
      return JSON.parse(investmentsData).map(
        (invData) => new Investment(invData)
      );
    }
    return [];
  }

  static async list(orderBy = "-created_date", limit = null) {
    // Load investments from localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      return []; // Return empty array if no user is logged in
    }
    return Investment.loadInvestments(user);
  }

  static async create(data) {
    // Create new investment and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to create investment");
    }
    const investment = new Investment({
      ...data,
      id: Date.now(),
      created_date: new Date().toISOString(),
    });

    const investments = Investment.loadInvestments(user);
    investments.push(investment);
    Investment.saveInvestments(investments, user);

    return investment;
  }

  static async update(id, data) {
    // Update investment and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to update investment");
    }
    const investments = Investment.loadInvestments(user);
    const index = investments.findIndex((inv) => inv.id === id);
    if (index !== -1) {
      investments[index] = new Investment({
        ...investments[index],
        ...data,
        id,
      });
      Investment.saveInvestments(investments, user);
      return investments[index];
    }
    return null;
  }

  static async delete(id) {
    // Delete investment and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to delete investment");
    }
    const investments = Investment.loadInvestments(user);
    const filteredInvestments = investments.filter((inv) => inv.id !== id);
    Investment.saveInvestments(filteredInvestments, user);
    return { success: true };
  }
}

export default Investment;
