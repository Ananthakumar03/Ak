import { AppLayout } from "@/components/app-layout";
import { MonthlySummary } from "@/components/reports/monthly-summary";
import { ProfitLossChart } from "@/components/reports/profit-loss-chart";
import { CategoryBreakdown } from "@/components/reports/category-breakdown";

export default function ReportsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground">
            Analyze your financial data and trends
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ProfitLossChart />
          <CategoryBreakdown />
        </div>

        <MonthlySummary />
      </div>
    </AppLayout>
  );
}
