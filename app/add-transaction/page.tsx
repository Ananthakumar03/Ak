import { AppLayout } from "@/components/app-layout";
import { TransactionForm } from "@/components/transaction-form";

export default function AddTransactionPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Add Transaction</h1>
          <p className="text-muted-foreground">
            Record a new income or expense
          </p>
        </div>

        <TransactionForm />
      </div>
    </AppLayout>
  );
}
