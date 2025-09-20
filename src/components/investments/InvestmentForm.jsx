import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import { Input } from "../ui/input.jsx";
import { Button } from "../ui/button.jsx";
import { Label } from "../ui/label.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select.jsx";
import FormCurrencySelector from "../shared/FormCurrencySelector.jsx";
import { X, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function InvestmentForm({ investment, onSave, onCancel }) {
  const [formData, setFormData] = useState(
    investment || {
      symbol: "",
      company_name: "",
      shares_owned: "",
      average_cost_per_share: "",
      current_price: "",
      purchase_date: "",
      investment_type: "stock",
      currency: "USD",
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      shares_owned: parseFloat(formData.shares_owned) || 0,
      average_cost_per_share: parseFloat(formData.average_cost_per_share) || 0,
      current_price: parseFloat(formData.current_price) || 0,
    });
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getTotalInvestment = () => {
    const shares = parseFloat(formData.shares_owned) || 0;
    const costPerShare = parseFloat(formData.average_cost_per_share) || 0;
    return shares * costPerShare;
  };

  const getCurrentValue = () => {
    const shares = parseFloat(formData.shares_owned) || 0;
    const currentPrice =
      parseFloat(formData.current_price) ||
      parseFloat(formData.average_cost_per_share) ||
      0;
    return shares * currentPrice;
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
              {investment ? "Edit Investment" : "Add Investment"}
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
              <Label htmlFor="symbol">Stock Symbol *</Label>
              <Input
                id="symbol"
                value={formData.symbol}
                onChange={(e) =>
                  handleChange("symbol", e.target.value.toUpperCase())
                }
                placeholder="AAPL"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company_name">Company Name</Label>
              <Input
                id="company_name"
                value={formData.company_name}
                onChange={(e) => handleChange("company_name", e.target.value)}
                placeholder="Apple Inc."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="investment_type">Investment Type</Label>
              <Select
                value={formData.investment_type}
                onValueChange={(value) =>
                  handleChange("investment_type", value)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stock">Stock</SelectItem>
                  <SelectItem value="etf">ETF</SelectItem>
                  <SelectItem value="mutual_fund">Mutual Fund</SelectItem>
                  <SelectItem value="bond">Bond</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="shares_owned">Shares Owned *</Label>
              <Input
                id="shares_owned"
                type="number"
                step="0.01"
                value={formData.shares_owned}
                onChange={(e) => handleChange("shares_owned", e.target.value)}
                placeholder="10"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="average_cost_per_share">
                Avg. Cost Per Share *
              </Label>
              <Input
                id="average_cost_per_share"
                type="number"
                step="0.01"
                value={formData.average_cost_per_share}
                onChange={(e) =>
                  handleChange("average_cost_per_share", e.target.value)
                }
                placeholder="150.00"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="current_price">Current Price</Label>
              <Input
                id="current_price"
                type="number"
                step="0.01"
                value={formData.current_price}
                onChange={(e) => handleChange("current_price", e.target.value)}
                placeholder="155.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchase_date">Purchase Date</Label>
              <Input
                id="purchase_date"
                type="date"
                value={formData.purchase_date}
                onChange={(e) => handleChange("purchase_date", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <FormCurrencySelector
                value={formData.currency}
                onValueChange={(value) => handleChange("currency", value)}
              />
            </div>

            {formData.shares_owned && formData.average_cost_per_share && (
              <div className="md:col-span-2 bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">
                  Investment Summary
                </h4>
                <div className="space-y-1 text-sm grid grid-cols-2 gap-4">
                  <div className="flex justify-between">
                    <span>Total Invested:</span>
                    <span className="font-bold">
                      ${getTotalInvestment().toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Current Value:</span>
                    <span className="font-bold">
                      ${getCurrentValue().toFixed(2)}
                    </span>
                  </div>
                  {formData.current_price && (
                    <div className="flex justify-between col-span-2">
                      <span>Gain/Loss:</span>
                      <span
                        className={`font-bold ${
                          getCurrentValue() - getTotalInvestment() >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {getCurrentValue() - getTotalInvestment() >= 0
                          ? "+"
                          : ""}
                        ${(getCurrentValue() - getTotalInvestment()).toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="md:col-span-2 flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-purple-600"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                {investment ? "Update Investment" : "Add Investment"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
