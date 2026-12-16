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
        <div className="grid grid-cols-[244px_minmax(0,1fr)]">
          <AccountSidebar />

          <main className="min-w-0 min-h-dvh bg-white p-6 rounded-lg mx-3 border border-dashed border-gray-300">{children}</main>
        </div>
      </DashboardPageLayout>
    </div>
  );
}
