"use client";

import type { TransactionFilters, Category, TransactionType } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { X } from "lucide-react";

const categories: Category[] = [
  "Salary",
  "Food",
  "Transport",
  "Bills",
  "Shopping",
  "Other",
];

interface TransactionsFiltersProps {
  filters: TransactionFilters;
  onFiltersChange: (filters: TransactionFilters) => void;
}

export function TransactionsFilters({
  filters,
  onFiltersChange,
}: TransactionsFiltersProps) {
  const handleClear = () => {
    onFiltersChange({
      dateFrom: "",
      dateTo: "",
      category: "all",
      type: "all",
    });
  };

  const hasActiveFilters =
    filters.dateFrom ||
    filters.dateTo ||
    filters.category !== "all" ||
    filters.type !== "all";

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Date From */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="dateFrom" className="text-sm text-muted-foreground">
                From Date
              </Label>
              <Input
                id="dateFrom"
                type="date"
                value={filters.dateFrom}
                onChange={(e) =>
                  onFiltersChange({ ...filters, dateFrom: e.target.value })
                }
                className="bg-input"
              />
            </div>

            {/* Date To */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="dateTo" className="text-sm text-muted-foreground">
                To Date
              </Label>
              <Input
                id="dateTo"
                type="date"
                value={filters.dateTo}
                onChange={(e) =>
                  onFiltersChange({ ...filters, dateTo: e.target.value })
                }
                className="bg-input"
              />
            </div>

            {/* Category */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm text-muted-foreground">Category</Label>
              <Select
                value={filters.category}
                onValueChange={(v) =>
                  onFiltersChange({
                    ...filters,
                    category: v as Category | "all",
                  })
                }
              >
                <SelectTrigger className="bg-input">
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Type */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm text-muted-foreground">Type</Label>
              <Select
                value={filters.type}
                onValueChange={(v) =>
                  onFiltersChange({
                    ...filters,
                    type: v as TransactionType | "all",
                  })
                }
              >
                <SelectTrigger className="bg-input">
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="mr-1 h-4 w-4" />
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
