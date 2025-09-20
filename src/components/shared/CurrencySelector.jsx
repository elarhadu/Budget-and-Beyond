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
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "GHS", symbol: "₵", name: "Ghanaian Cedi" },
];

export default function CurrencySelector({
  value,
  onValueChange,
  className = "",
}) {
  const currentCurrency =
    currencies.find((c) => c.code === value) || currencies[0];

  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={`w-fit ${className}`}>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          <SelectValue>
            {currentCurrency.symbol} {currentCurrency.code}
          </SelectValue>
        </div>
      </SelectTrigger>
      <SelectContent>
        {currencies.map((currency) => (
          <SelectItem key={currency.code} value={currency.code}>
            <div className="flex items-center gap-2">
              <span className="font-medium">{currency.symbol}</span>
              <span>{currency.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
