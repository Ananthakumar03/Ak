"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTransactions } from "@/lib/transaction-context";
import type { Transaction, TransactionType, Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";

const categories: Category[] = [
  "Salary",
  "Food",
  "Transport",
  "Bills",
  "Shopping",
  "Other",
];

interface TransactionFormProps {
  initialData?: Transaction;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function TransactionForm({
  initialData,
  onSuccess,
  onCancel,
}: TransactionFormProps) {
  const router = useRouter();
  const { addTransaction, updateTransaction } = useTransactions();
  const isEditing = !!initialData;

  const [date, setDate] = useState(
    initialData?.date || new Date().toISOString().split("T")[0]
  );
  const [type, setType] = useState<TransactionType>(
    initialData?.type || "expense"
  );
  const [category, setCategory] = useState<Category>(
    initialData?.category || "Other"
  );
  const [amount, setAmount] = useState(
    initialData?.amount?.toString() || ""
  );
  const [notes, setNotes] = useState(initialData?.notes || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const transactionData = {
      date,
      type,
      category,
      amount: parseFloat(amount) || 0,
      notes,
    };

    if (isEditing && initialData) {
      updateTransaction(initialData.id, transactionData);
    } else {
      addTransaction(transactionData);
    }

    if (onSuccess) {
      onSuccess();
    } else {
      router.push("/transactions");
    }
  };

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>
          {isEditing ? "Edit Transaction" : "Add Transaction"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Date */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="bg-input"
            />
          </div>

          {/* Transaction Type */}
          <div className="flex flex-col gap-2">
            <Label>Transaction Type</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "flex-1 transition-colors",
                  type === "income" &&
                    "border-income bg-income/20 text-income hover:bg-income/30 hover:text-income"
                )}
                onClick={() => setType("income")}
              >
                Income
              </Button>
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "flex-1 transition-colors",
                  type === "expense" &&
                    "border-expense bg-expense/20 text-expense hover:bg-expense/30 hover:text-expense"
                )}
                onClick={() => setType("expense")}
              >
                Expense
              </Button>
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
              <SelectTrigger className="bg-input">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="amount">Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                id="amount"
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                placeholder="0.00"
                className="bg-input pl-7"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add a note..."
              rows={3}
              className="bg-input resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="flex-1"
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              className={cn("flex-1", type === "income" ? "bg-income hover:bg-income/90 text-income-foreground" : "bg-primary hover:bg-primary/90")}
            >
              <Check className="mr-2 h-4 w-4" />
              {isEditing ? "Update" : "Add"} Transaction
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
