import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card.jsx";
import { Input } from "../ui/input.jsx";
import { Button } from "../ui/button.jsx";
import { Label } from "../ui/label.jsx";
import { X, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { formatCurrency } from "../shared/currencyUtils";

export default function AddSavingsForm({
  goal,
  onSave,
  onCancel,
  currency = "USD",
}) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      goal_id: goal.id,
      amount: parseFloat(amount) || 0,
    });
  };

  const getNewTotal = () => {
    const addAmount = parseFloat(amount) || 0;
    return Math.min(goal.current_amount + addAmount, goal.target_amount);
  };

  const getRemainingNeeded = () => {
    return Math.max(0, goal.target_amount - goal.current_amount);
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
              Add to {goal.name}
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onCancel}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-sm text-slate-600 space-y-1">
            <p>
              Current Amount:{" "}
              <span className="font-bold text-green-600">
                {formatCurrency(goal.current_amount, currency)}
              </span>
            </p>
            <p>
              Remaining Needed:{" "}
              <span className="font-bold text-orange-600">
                {formatCurrency(getRemainingNeeded(), currency)}
              </span>
            </p>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount to Add *</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
              />
            </div>

            {amount && (
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">
                  Addition Summary
                </h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Adding:</span>
                    <span className="font-bold text-green-700">
                      {formatCurrency(parseFloat(amount), currency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>New Total:</span>
                    <span className="font-bold">
                      {formatCurrency(getNewTotal(), currency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Progress:</span>
                    <span className="font-bold text-green-600">
                      {((getNewTotal() / goal.target_amount) * 100).toFixed(1)}%
                    </span>
                  </div>
                  {getNewTotal() >= goal.target_amount && (
                    <div className="text-center mt-2 p-2 bg-green-100 rounded">
                      <span className="text-green-800 font-bold">
                        🎉 Goal will be achieved!
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-green-600 to-emerald-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add to Savings
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
