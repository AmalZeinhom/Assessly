import AccountSidebar from "@/components/layout/Account/AccountSidebar";
import Header from "@/components/layout/Dashboard/Header";
import { UserRound } from "lucide-react";
import type { ReactNode } from "react";

interface AdminAccountLayoutProps {
  children: ReactNode;
}

export default function AdminAccountLayout({
  children,
}: AdminAccountLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Account Settings"
        icon={UserRound}
        backHref="/diplomasList"
      />

      <section className="mt-6">
        <div className="grid grid-cols-[244px_minmax(0,1fr)]">
          <AccountSidebar baseHref="/accountSettings" />

          <main className="min-w-0 min-h-dvh mx-3 rounded-lg border border-dashed border-gray-300 bg-white p-6">
            {children}
          </main>
        </div>
      </section>
    </div>
  );
}
