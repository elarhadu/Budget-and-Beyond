import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select.jsx";
import { DollarSign } from "lucide-react";

const currencies = [
  { code: "USD", symbol: "$", name: "US Dollar", flag: "🇺🇸" },
  { code: "GBP", symbol: "£", name: "British Pound", flag: "🇬🇧" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar", flag: "🇨🇦" },
  { code: "GHS", symbol: "₵", name: "Ghanaian Cedi", flag: "🇬🇭" },
];

export default function FormCurrencySelector({
  value,
  onValueChange,
  className = "",
  placeholder = "Select currency",
}) {
  const currentCurrency =
    currencies.find((c) => c.code === value) || currencies[0];

  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder}>
          <div className="flex items-center gap-2">
            <span className="text-lg">{currentCurrency.flag}</span>
            <span>{currentCurrency.symbol}</span>
            <span className="text-slate-600">{currentCurrency.code}</span>
          </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {currencies.map((currency) => (
          <SelectItem key={currency.code} value={currency.code}>
            <div className="flex items-center gap-2">
              <span className="text-lg">{currency.flag}</span>
              <span className="font-medium">{currency.symbol}</span>
              <span className="text-slate-600">{currency.code}</span>
              <span className="text-xs text-slate-500 ml-auto">
                {currency.name}
              </span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
