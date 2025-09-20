import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import { Input } from "../ui/input.jsx";
import { Button } from "../ui/button.jsx";
import { Label } from "../ui/label.jsx";
import { Textarea } from "../ui/textarea.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select.jsx";
import FormCurrencySelector from "../shared/FormCurrencySelector.jsx";
import { X, Save } from "lucide-react";
import { motion } from "framer-motion";

export default function DebtForm({ debt, onSave, onCancel }) {
  const [formData, setFormData] = useState(
    debt || {
      name: "",
      type: "student_loan",
      original_amount: "",
      current_balance: "",
      minimum_payment: "",
      interest_rate: "",
      due_date: "",
      creditor: "",
      notes: "",
      currency: "USD",
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      original_amount: parseFloat(formData.original_amount) || 0,
      current_balance: parseFloat(formData.current_balance) || 0,
      minimum_payment: parseFloat(formData.minimum_payment) || 0,
      interest_rate: parseFloat(formData.interest_rate) || 0,
    });
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
    >
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold text-slate-900">
              {debt ? "Edit Debt" : "Add New Debt"}
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onCancel}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Debt Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Federal Student Loan"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Debt Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => handleChange("type", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student_loan">Student Loan</SelectItem>
                  <SelectItem value="personal_loan">Personal Loan</SelectItem>
                  <SelectItem value="credit_card">Credit Card</SelectItem>
                  <SelectItem value="family_friend">Family/Friend</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="creditor">Creditor</Label>
              <Input
                id="creditor"
                value={formData.creditor}
                onChange={(e) => handleChange("creditor", e.target.value)}
                placeholder="Bank name or person"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <FormCurrencySelector
                value={formData.currency}
                onValueChange={(value) => handleChange("currency", value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="original_amount">Original Amount *</Label>
              <Input
                id="original_amount"
                type="number"
                step="0.01"
                value={formData.original_amount}
                onChange={(e) =>
                  handleChange("original_amount", e.target.value)
                }
                placeholder="10000.00"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="current_balance">Current Balance *</Label>
              <Input
                id="current_balance"
                type="number"
                step="0.01"
                value={formData.current_balance}
                onChange={(e) =>
                  handleChange("current_balance", e.target.value)
                }
                placeholder="8500.00"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="minimum_payment">Minimum Payment</Label>
              <Input
                id="minimum_payment"
                type="number"
                step="0.01"
                value={formData.minimum_payment}
                onChange={(e) =>
                  handleChange("minimum_payment", e.target.value)
                }
                placeholder="150.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interest_rate">Interest Rate (%)</Label>
              <Input
                id="interest_rate"
                type="number"
                step="0.01"
                value={formData.interest_rate}
                onChange={(e) => handleChange("interest_rate", e.target.value)}
                placeholder="4.5"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="due_date">Next Due Date</Label>
              <Input
                id="due_date"
                type="date"
                value={formData.due_date}
                onChange={(e) => handleChange("due_date", e.target.value)}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleChange("notes", e.target.value)}
                placeholder="Additional notes about this debt..."
                rows={3}
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-purple-600"
              >
                <Save className="w-4 h-4 mr-2" />
                {debt ? "Update Debt" : "Add Debt"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
