"use client";

import { useMemo } from "react";
import { useTransactions } from "@/lib/transaction-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MonthlyData {
  month: string;
  year: number;
  income: number;
  expenses: number;
  profit: number;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function MonthlySummary() {
  const { transactions } = useTransactions();

  const monthlyData = useMemo(() => {
    const grouped = new Map<string, MonthlyData>();

    transactions.forEach((t) => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const monthName = date.toLocaleDateString("en-US", { month: "long" });

      if (!grouped.has(key)) {
        grouped.set(key, {
          month: monthName,
          year: date.getFullYear(),
          income: 0,
          expenses: 0,
          profit: 0,
        });
      }

      const data = grouped.get(key)!;
      if (t.type === "income") {
        data.income += t.amount;
      } else {
        data.expenses += t.amount;
      }
      data.profit = data.income - data.expenses;
    });

    // Sort by date descending
    return Array.from(grouped.entries())
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([, data]) => data);
  }, [transactions]);

  if (monthlyData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-muted-foreground">No data available</p>
            <p className="text-sm text-muted-foreground/70">
              Add transactions to see monthly reports
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          {monthlyData.map((data, index) => (
            <div
              key={`${data.month}-${data.year}`}
              className="rounded-lg border border-border bg-secondary/30 p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-foreground">
                  {data.month} {data.year}
                </h3>
                <div className="flex items-center gap-1">
                  {data.profit > 0 ? (
                    <TrendingUp className="h-4 w-4 text-income" />
                  ) : data.profit < 0 ? (
                    <TrendingDown className="h-4 w-4 text-expense" />
                  ) : (
                    <Minus className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span
                    className={cn(
                      "font-semibold",
                      data.profit > 0
                        ? "text-income"
                        : data.profit < 0
                        ? "text-expense"
                        : "text-muted-foreground"
                    )}
                  >
                    {formatCurrency(data.profit)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Income</p>
                  <p className="text-sm font-medium text-income">
                    {formatCurrency(data.income)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Expenses</p>
                  <p className="text-sm font-medium text-expense">
                    {formatCurrency(data.expenses)}
                  </p>
                </div>
              </div>

              {/* Progress bar visualization */}
              <div className="mt-3">
                <div className="h-2 rounded-full bg-secondary overflow-hidden flex">
                  {data.income > 0 && (
                    <div
                      className="h-full bg-income"
                      style={{
                        width: `${(data.income / (data.income + data.expenses)) * 100}%`,
                      }}
                    />
                  )}
                  {data.expenses > 0 && (
                    <div
                      className="h-full bg-expense"
                      style={{
                        width: `${(data.expenses / (data.income + data.expenses)) * 100}%`,
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
