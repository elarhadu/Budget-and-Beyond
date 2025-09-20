class Payment {
  constructor(data = {}) {
    this.debt_id = data.debt_id || null;
    this.amount = data.amount || 0;
    this.payment_date = data.payment_date || new Date().toISOString();
    this.payment_type = data.payment_type || "regular";
    this.payment_method = data.payment_method || "bank_transfer";
    this.notes = data.notes || "";
    this.id = data.id;
    this.created_date = data.created_date || new Date().toISOString();
  }

  // Save payments to localStorage
  static savePayments(payments, user = null) {
    const key = user ? user.getStorageKey("payments") : "fintrackr_payments";
    localStorage.setItem(key, JSON.stringify(payments));
  }

  // Load payments from localStorage
  static loadPayments(user = null) {
    const key = user ? user.getStorageKey("payments") : "fintrackr_payments";
    const paymentsData = localStorage.getItem(key);
    if (paymentsData) {
      return JSON.parse(paymentsData).map(
        (paymentData) => new Payment(paymentData)
      );
    }
    return [];
  }

  static async list(orderBy = "-payment_date", limit = null) {
    // Load payments from localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      return []; // Return empty array if no user is logged in
    }
    return Payment.loadPayments(user);
  }

  static async create(data) {
    // Create new payment and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to create payment");
    }
    const payment = new Payment({
      ...data,
      id: Date.now(),
      created_date: new Date().toISOString(),
    });

    const payments = Payment.loadPayments(user);
    payments.push(payment);
    Payment.savePayments(payments, user);

    return payment;
  }

  static async update(id, data) {
    // Update payment and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to update payment");
    }
    const payments = Payment.loadPayments(user);
    const index = payments.findIndex((payment) => payment.id === id);
    if (index !== -1) {
      payments[index] = new Payment({ ...payments[index], ...data, id });
      Payment.savePayments(payments, user);
      return payments[index];
    }
    return null;
  }

  static async delete(id) {
    // Delete payment and save to localStorage
    const user = await import("./User.js").then((m) => m.default.load());
    if (!user) {
      throw new Error("User must be logged in to delete payment");
    }
    const payments = Payment.loadPayments(user);
    const filteredPayments = payments.filter((payment) => payment.id !== id);
    Payment.savePayments(filteredPayments, user);
    return { success: true };
  }
}

export default Payment;
