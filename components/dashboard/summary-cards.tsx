"use client";

import { useTransactions } from "@/lib/transaction-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from "lucide-react";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function SummaryCards() {
  const { totalIncome, totalExpenses, netProfitLoss, balance } = useTransactions();

  const cards = [
    {
      title: "Total Income",
      value: formatCurrency(totalIncome),
      icon: TrendingUp,
      className: "border-income/30 bg-income/10",
      iconClassName: "text-income",
      valueClassName: "text-income",
    },
    {
      title: "Total Expenses",
      value: formatCurrency(totalExpenses),
      icon: TrendingDown,
      className: "border-expense/30 bg-expense/10",
      iconClassName: "text-expense",
      valueClassName: "text-expense",
    },
    {
      title: "Net Profit/Loss",
      value: formatCurrency(netProfitLoss),
      icon: PiggyBank,
      className: netProfitLoss >= 0 ? "border-income/30 bg-income/10" : "border-expense/30 bg-expense/10",
      iconClassName: netProfitLoss >= 0 ? "text-income" : "text-expense",
      valueClassName: netProfitLoss >= 0 ? "text-income" : "text-expense",
    },
    {
      title: "Current Balance",
      value: formatCurrency(balance),
      icon: Wallet,
      className: "border-primary/30 bg-primary/10",
      iconClassName: "text-primary",
      valueClassName: "text-foreground",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title} className={card.className}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className={`h-5 w-5 ${card.iconClassName}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${card.valueClassName}`}>
              {card.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
