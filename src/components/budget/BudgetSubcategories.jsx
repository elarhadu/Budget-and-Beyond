import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import { Label } from "../ui/label.jsx";
import { Badge } from "../ui/badge.jsx";
import { Progress } from "../ui/progress.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select.jsx";
import {
  Plus,
  Trash2,
  Edit,
  Check,
  X,
  Home,
  Zap,
  Car,
  ShoppingBag,
  Utensils,
  Gamepad2,
  Stethoscope,
  GraduationCap,
  CreditCard,
  Calculator,
  TrendingUp,
  PiggyBank,
  TrendingDown,
  DollarSign,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "../shared/currencyUtils";

const CATEGORY_ICONS = {
  housing: Home,
  utilities: Zap,
  transportation: Car,
  groceries: ShoppingBag,
  dining: Utensils,
  entertainment: Gamepad2,
  healthcare: Stethoscope,
  education: GraduationCap,
  other: CreditCard,
};

const CATEGORY_COLORS = {
  housing: "bg-blue-100 text-blue-800",
  utilities: "bg-yellow-100 text-yellow-800",
  transportation: "bg-purple-100 text-purple-800",
  groceries: "bg-green-100 text-green-800",
  dining: "bg-orange-100 text-orange-800",
  entertainment: "bg-pink-100 text-pink-800",
  healthcare: "bg-red-100 text-red-800",
  education: "bg-indigo-100 text-indigo-800",
  other: "bg-gray-100 text-gray-800",
};

const BUDGET_TYPES = [
  {
    id: "living_expenses",
    name: "Living Expenses",
    icon: Home,
    color: "bg-blue-100 text-blue-800",
    description: "Essential daily living costs",
  },
  {
    id: "debt",
    name: "Debt Payments",
    icon: CreditCard,
    color: "bg-red-100 text-red-800",
    description: "Monthly debt repayments",
  },
  {
    id: "savings",
    name: "Savings",
    icon: PiggyBank,
    color: "bg-green-100 text-green-800",
    description: "Money set aside for future",
  },
  {
    id: "investment",
    name: "Investments",
    icon: TrendingUp,
    color: "bg-purple-100 text-purple-800",
    description: "Investment contributions",
  },
];

const getCategoryIcon = (category) =>
  CATEGORY_ICONS[category] || CATEGORY_ICONS.other;
const getCategoryColor = (category) =>
  CATEGORY_COLORS[category] || CATEGORY_COLORS.other;

export default function BudgetSubcategories({
  budget,
  onUpdateBudget,
  currency = "USD",
}) {
  const [editingCategory, setEditingCategory] = useState(null);
  const [selectedBudgetType, setSelectedBudgetType] =
    useState("living_expenses");
  const [newCategory, setNewCategory] = useState({
    name: "",
    category: "other",
    amount: "",
    type: "need",
    budgetType: "living_expenses",
  });

  // Update newCategory.budgetType when selectedBudgetType changes
  useEffect(() => {
    setNewCategory((prev) => ({
      ...prev,
      budgetType: selectedBudgetType,
    }));
  }, [selectedBudgetType]);

  const getSubcategories = (budgetType = null) => {
    const allSubcategories = budget?.subcategories || [];
    if (budgetType) {
      return allSubcategories.filter((sub) => sub.budgetType === budgetType);
    }
    return allSubcategories;
  };

  const getTotalAllocated = (budgetType = null) => {
    return getSubcategories(budgetType).reduce(
      (total, sub) => total + (sub.amount || 0),
      0
    );
  };

  const getRemainingAmount = (budgetType) => {
    const totalAllocated = getTotalAllocated(budgetType);
    const budgetAmount = getBudgetAmount(budgetType);
    return budgetAmount - totalAllocated;
  };

  const getBudgetAmount = (budgetType) => {
    const monthlyIncome = budget?.monthly_income || 0;
    switch (budgetType) {
      case "living_expenses":
        return (
          (monthlyIncome * (budget?.living_expenses_percentage || 0)) / 100
        );
      case "debt":
        return (monthlyIncome * (budget?.debt_percentage || 0)) / 100;
      case "savings":
        return (monthlyIncome * (budget?.savings_percentage || 0)) / 100;
      case "investment":
        return (monthlyIncome * (budget?.investment_percentage || 0)) / 100;
      default:
        return 0;
    }
  };

  const getNeedsTotal = (budgetType) => {
    const subcategories = getSubcategories(budgetType);
    return subcategories
      .filter((sub) => sub.type === "need")
      .reduce((total, sub) => total + (sub.amount || 0), 0);
  };

  const getWantsTotal = (budgetType) => {
    const subcategories = getSubcategories(budgetType);
    return subcategories
      .filter((sub) => sub.type === "want")
      .reduce((total, sub) => total + (sub.amount || 0), 0);
  };

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.amount) {
      const updatedSubcategories = [
        ...getSubcategories(),
        {
          id: Date.now(),
          name: newCategory.name,
          category: newCategory.category,
          amount: parseFloat(newCategory.amount),
          type: newCategory.type,
          budgetType: selectedBudgetType, // Use selectedBudgetType instead of newCategory.budgetType
        },
      ];
      onUpdateBudget({ subcategories: updatedSubcategories });
      setNewCategory({
        name: "",
        category: "other",
        amount: "",
        type: "need",
        budgetType: selectedBudgetType,
      });
    }
  };

  const handleUpdateCategory = (categoryId, updates) => {
    const subcategories = getSubcategories().map((sub) =>
      sub.id === categoryId ? { ...sub, ...updates } : sub
    );
    onUpdateBudget({ subcategories });
  };

  const handleDeleteCategory = (categoryId) => {
    const subcategories = getSubcategories().filter(
      (sub) => sub.id !== categoryId
    );
    onUpdateBudget({ subcategories });
  };

  const getBudgetTypeInfo = (budgetType) => {
    return BUDGET_TYPES.find((bt) => bt.id === budgetType) || BUDGET_TYPES[0];
  };

  const currentBudgetType = getBudgetTypeInfo(selectedBudgetType);
  const budgetAmount = getBudgetAmount(selectedBudgetType);
  const totalAllocated = getTotalAllocated(selectedBudgetType);
  const remainingAmount = getRemainingAmount(selectedBudgetType);
  const needsTotal = getNeedsTotal(selectedBudgetType);
  const wantsTotal = getWantsTotal(selectedBudgetType);

  return (
    <div className="space-y-6">
      {/* Budget Type Selector */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-purple-600" />
            Budget Subcategories
          </CardTitle>
          <p className="text-sm text-slate-500">
            Break down your budget categories into specific subcategories.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {BUDGET_TYPES.map((budgetType) => {
              const IconComponent = budgetType.icon;
              const isSelected = selectedBudgetType === budgetType.id;
              const typeAmount = getBudgetAmount(budgetType.id);
              const typeAllocated = getTotalAllocated(budgetType.id);

              return (
                <Button
                  key={budgetType.id}
                  variant={isSelected ? "default" : "outline"}
                  className={`h-auto p-4 flex flex-col items-center gap-2 ${
                    isSelected ? budgetType.color : ""
                  }`}
                  onClick={() => setSelectedBudgetType(budgetType.id)}
                >
                  <IconComponent className="w-5 h-5" />
                  <div className="text-center">
                    <p className="font-medium text-sm">{budgetType.name}</p>
                    <p className="text-xs opacity-75">
                      {formatCurrency(typeAmount, currency)}
                    </p>
                    <p className="text-xs opacity-75">
                      {formatCurrency(typeAllocated, currency)} allocated
                    </p>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Selected Budget Type Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Allocated</p>
                <p className="text-xl font-bold text-slate-900">
                  {formatCurrency(totalAllocated, currency)}
                </p>
              </div>
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calculator className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Remaining</p>
                <p
                  className={`text-xl font-bold ${
                    remainingAmount >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {formatCurrency(remainingAmount, currency)}
                </p>
              </div>
              <div
                className={`p-2 rounded-lg ${
                  remainingAmount >= 0 ? "bg-green-100" : "bg-red-100"
                }`}
              >
                <TrendingUp
                  className={`w-5 h-5 ${
                    remainingAmount >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Budget Total</p>
                <p className="text-xl font-bold text-slate-900">
                  {formatCurrency(budgetAmount, currency)}
                </p>
              </div>
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Needs vs Wants Breakdown */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" />
            {currentBudgetType.name} - Needs vs Wants Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-green-600">
                  Needs
                </span>
                <span className="text-sm font-bold text-green-600">
                  {formatCurrency(needsTotal, currency)}
                </span>
              </div>
              <Progress
                value={budgetAmount > 0 ? (needsTotal / budgetAmount) * 100 : 0}
                className="h-2"
              />
              <p className="text-xs text-slate-500 mt-1">
                {budgetAmount > 0
                  ? ((needsTotal / budgetAmount) * 100).toFixed(1)
                  : 0}
                % of {currentBudgetType.name.toLowerCase()}
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-orange-600">
                  Wants
                </span>
                <span className="text-sm font-bold text-orange-600">
                  {formatCurrency(wantsTotal, currency)}
                </span>
              </div>
              <Progress
                value={budgetAmount > 0 ? (wantsTotal / budgetAmount) * 100 : 0}
                className="h-2"
              />
              <p className="text-xs text-slate-500 mt-1">
                {budgetAmount > 0
                  ? ((wantsTotal / budgetAmount) * 100).toFixed(1)
                  : 0}
                % of {currentBudgetType.name.toLowerCase()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add New Subcategory */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Add New Subcategory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
            <div className="md:col-span-2">
              <Label htmlFor="new-category-name">Name</Label>
              <Input
                id="new-category-name"
                placeholder="e.g., Rent, Netflix"
                value={newCategory.name}
                onChange={(e) =>
                  setNewCategory({ ...newCategory, name: e.target.value })
                }
              />
            </div>
            <div>
              <Label htmlFor="new-category-category">Category</Label>
              <Select
                value={newCategory.category}
                onValueChange={(value) =>
                  setNewCategory({ ...newCategory, category: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(CATEGORY_ICONS).map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      <div className="flex items-center gap-2 capitalize">
                        {React.createElement(CATEGORY_ICONS[cat], {
                          className: "w-4 h-4",
                        })}
                        {cat.replace("_", " ")}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="new-category-amount">Amount</Label>
              <Input
                id="new-category-amount"
                type="number"
                placeholder="0.00"
                value={newCategory.amount}
                onChange={(e) =>
                  setNewCategory({ ...newCategory, amount: e.target.value })
                }
              />
            </div>
            <div>
              <Label htmlFor="new-category-type">Type</Label>
              <Select
                value={newCategory.type}
                onValueChange={(value) =>
                  setNewCategory({ ...newCategory, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="need">Need</SelectItem>
                  <SelectItem value="want">Want</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleAddCategory} className="md:col-span-1">
              <Plus className="w-4 h-4 mr-2" /> Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Subcategories List */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Your {currentBudgetType.name} Subcategories</CardTitle>
        </CardHeader>
        <CardContent>
          {getSubcategories(selectedBudgetType).length === 0 ? (
            <div className="text-center py-8">
              <Calculator className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-500">No subcategories added yet</p>
              <p className="text-sm text-slate-400">
                Add subcategories to break down your{" "}
                {currentBudgetType.name.toLowerCase()}
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              <AnimatePresence>
                {getSubcategories(selectedBudgetType).map((subcategory) => {
                  const IconComponent = getCategoryIcon(subcategory.category);
                  const isEditing = editingCategory === subcategory.id;

                  return (
                    <motion.div
                      key={subcategory.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="bg-slate-50 p-4 rounded-lg"
                    >
                      {isEditing ? (
                        <EditCategoryForm
                          subcategory={subcategory}
                          onSave={(updates) =>
                            handleUpdateCategory(subcategory.id, updates)
                          }
                          onCancel={() => setEditingCategory(null)}
                        />
                      ) : (
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div
                              className={`p-2 rounded-lg ${getCategoryColor(
                                subcategory.category
                              )} flex-shrink-0`}
                            >
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-slate-900 truncate">
                                {subcategory.name}
                              </p>
                              <div className="flex items-center gap-2 flex-wrap">
                                <Badge
                                  className={`${getCategoryColor(
                                    subcategory.category
                                  )} text-xs`}
                                >
                                  {subcategory.category}
                                </Badge>
                                <Badge
                                  variant={
                                    subcategory.type === "need"
                                      ? "default"
                                      : "secondary"
                                  }
                                  className="text-xs"
                                >
                                  {subcategory.type}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between sm:justify-end gap-2 flex-shrink-0">
                            <p className="font-bold text-lg text-slate-800">
                              {formatCurrency(subcategory.amount, currency)}
                            </p>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  setEditingCategory(subcategory.id)
                                }
                                className="h-8 w-8"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  handleDeleteCategory(subcategory.id)
                                }
                                className="text-red-500 hover:text-red-700 h-8 w-8"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function EditCategoryForm({ subcategory, onSave, onCancel }) {
  const [formData, setFormData] = useState(subcategory);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = () => {
    onSave({ ...formData, amount: parseFloat(formData.amount) });
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
      <Input
        id="name"
        value={formData.name}
        onChange={handleChange}
        className="flex-1"
      />
      <Select
        value={formData.category}
        onValueChange={(v) => handleSelectChange("category", v)}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.keys(CATEGORY_ICONS).map((cat) => (
            <SelectItem key={cat} value={cat}>
              <div className="flex items-center gap-2 capitalize">
                {React.createElement(CATEGORY_ICONS[cat], {
                  className: "w-4 h-4",
                })}
                {cat.replace("_", " ")}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input
        id="amount"
        type="number"
        value={formData.amount}
        onChange={handleChange}
        className="w-[100px]"
      />
      <Select
        value={formData.type}
        onValueChange={(v) => handleSelectChange("type", v)}
      >
        <SelectTrigger className="w-[100px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="need">Need</SelectItem>
          <SelectItem value="want">Want</SelectItem>
        </SelectContent>
      </Select>
      <Button size="icon" onClick={handleSave}>
        <Check className="w-4 h-4" />
      </Button>
      <Button size="icon" variant="outline" onClick={onCancel}>
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}
