import Sidebar from "@/components/layout/Dashboard/Sidebar";
import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-[244px_minmax(0,1fr)]">
      <Sidebar />

      <main className="min-w-0 bg-gray-50">{children}</main>
    </div>
  );
}
