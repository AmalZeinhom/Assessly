import AccountSidebar from "@/components/layout/Account/AccountSidebar";
import DashboardPageLayout from "@/components/layout/Dashboard/DashboardPageLayout";
import { UserRound } from "lucide-react";
import type { ReactNode } from "react";

interface AccountLayoutProps {
  children: ReactNode;
}

export default function AccountLayout({ children }: AccountLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardPageLayout
        label="Account"
        title="Account Settings"
        icon={UserRound}
        backButton
      >
        <div className="grid min-w-0 grid-cols-1 gap-2 px-1 sm:px-2 md:grid-cols-[190px_minmax(0,1fr)] lg:grid-cols-[244px_minmax(0,1fr)]">
          <AccountSidebar />

          <main className="mx-1 min-h-dvh min-w-0 rounded-lg border border-dashed border-gray-300 bg-white p-4 sm:mx-2 sm:p-6">
            {children}
          </main>
        </div>
      </DashboardPageLayout>
    </div>
  );
}
