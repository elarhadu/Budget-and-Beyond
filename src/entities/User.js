class User {
  constructor(data = {}) {
    this.id = data.id;
    this.full_name = data.full_name || "";
    this.email = data.email || "";
    this.preferred_currency = data.preferred_currency || "USD";
    this.created_date = data.created_date || new Date().toISOString();
  }

  // Save user to localStorage
  save() {
    localStorage.setItem("fintrackr_user", JSON.stringify(this));
    return this;
  }

  // Load user from localStorage
  static load() {
    const userData = localStorage.getItem("fintrackr_user");
    if (userData) {
      return new User(JSON.parse(userData));
    }
    return null;
  }

  // Clear user from localStorage
  static clear() {
    localStorage.removeItem("fintrackr_user");
  }

  // Get user-specific storage key
  getStorageKey(entityType) {
    return `fintrackr_${entityType}_user_${this.id}`;
  }

  // Clear all user data
  static clearAllUserData() {
    const keys = Object.keys(localStorage);
    keys.forEach((key) => {
      if (key.startsWith("fintrackr_") && key.includes("_user_")) {
        localStorage.removeItem(key);
      }
    });
  }

  // Migrate data from old ID to new consistent ID
  static migrateUserData(oldUserId, newUserId, email) {
    const entityTypes = [
      "debts",
      "budgets",
      "savings_goals",
      "investments",
      "payments",
    ];

    entityTypes.forEach((entityType) => {
      const oldKey = `fintrackr_${entityType}_user_${oldUserId}`;
      const newKey = `fintrackr_${entityType}_user_${newUserId}`;

      const oldData = localStorage.getItem(oldKey);
      if (oldData) {
        localStorage.setItem(newKey, oldData);
        localStorage.removeItem(oldKey);
      }
    });
  }

  static async me() {
    // Load user from localStorage
    const user = User.load();
    if (!user) {
      // Clear any existing data when no user is logged in
      User.clearAllUserData();
    }
    return user;
  }

  static async login(email) {
    // Check if user already exists
    const existingUser = User.load();
    if (existingUser && existingUser.email === email) {
      return existingUser;
    }

    // Create a consistent ID based on email hash
    const emailHash = email.split("").reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);
    const userId = Math.abs(emailHash);

    // Check if there's existing data with old ID and migrate it
    if (existingUser && existingUser.id !== userId) {
      User.migrateUserData(existingUser.id, userId, email);
    }

    // Create new user with consistent ID
    const user = new User({
      id: userId,
      full_name: email.split("@")[0], // Use email prefix as name for demo
      email: email,
      preferred_currency: "USD",
      created_date: new Date().toISOString(),
    });
    return user.save();
  }

  static async logout() {
    // Clear user from localStorage
    User.clear();
    return { success: true };
  }

  static async create(data) {
    // Create a consistent ID based on email hash
    const emailHash = data.email.split("").reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);
    const userId = Math.abs(emailHash);

    // Create new user with consistent ID
    const user = new User({
      ...data,
      id: userId,
      created_date: new Date().toISOString(),
    });
    return user.save();
  }

  static async update(id, data) {
    // Mock implementation
    return new User({ ...data, id });
  }

  static async updateMyUserData(data) {
    // Mock implementation for updating current user's data
    return new User({
      id: 1,
      full_name: "John Doe",
      email: "john.doe@example.com",
      ...data,
      created_date: "2024-01-01T00:00:00Z",
    });
  }
}

export default User;
