"use client";

import { useMemo } from "react";
import { useTransactions } from "@/lib/transaction-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Category } from "@/lib/types";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

const categoryColors: Record<Category, string> = {
  Salary: "bg-chart-1",
  Food: "bg-chart-2",
  Transport: "bg-chart-3",
  Bills: "bg-chart-4",
  Shopping: "bg-chart-5",
  Other: "bg-muted-foreground",
};

export function CategoryBreakdown() {
  const { transactions } = useTransactions();

  const expensesByCategory = useMemo(() => {
    const grouped = new Map<Category, number>();

    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        const current = grouped.get(t.category) || 0;
        grouped.set(t.category, current + t.amount);
      });

    const total = Array.from(grouped.values()).reduce((sum, val) => sum + val, 0);

    return Array.from(grouped.entries())
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  if (expensesByCategory.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Expenses by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-muted-foreground">No expense data available</p>
            <p className="text-sm text-muted-foreground/70">
              Add expense transactions to see the breakdown
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Expenses by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {expensesByCategory.map((item) => (
            <div key={item.category} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`h-3 w-3 rounded-full ${categoryColors[item.category]}`}
                  />
                  <span className="text-sm font-medium">{item.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {item.percentage.toFixed(1)}%
                  </span>
                  <span className="text-sm font-semibold">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full ${categoryColors[item.category]} transition-all duration-500`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
