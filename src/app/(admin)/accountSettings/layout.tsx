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

      <section className="mt-4 sm:mt-6">
        <div className="grid min-w-0 grid-cols-1 gap-2 px-1 sm:px-2 md:grid-cols-[190px_minmax(0,1fr)] lg:grid-cols-[244px_minmax(0,1fr)]">
          <AccountSidebar baseHref="/accountSettings" />

          <main className="mx-1 min-h-dvh min-w-0 rounded-lg border border-dashed border-gray-300 bg-white p-4 sm:mx-2 sm:p-6">
            {children}
          </main>
        </div>
      </section>
    </div>
  );
}
