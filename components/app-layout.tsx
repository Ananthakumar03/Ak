"use client";

import { TransactionProvider } from "@/lib/transaction-context";
import { AppSidebar } from "./app-sidebar";
import { MobileSidebar } from "./mobile-sidebar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <TransactionProvider>
      <div className="min-h-screen bg-background">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <AppSidebar />
        </div>

        {/* Main Content */}
        <div className="md:ml-64">
          {/* Mobile Header */}
          <header className="sticky top-0 z-30 flex h-14 items-center border-b border-border bg-background px-4 md:hidden">
            <MobileSidebar />
            <span className="ml-2 text-lg font-semibold">FinanceApp</span>
          </header>

          {/* Page Content */}
          <main className="p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </TransactionProvider>
  );
}
