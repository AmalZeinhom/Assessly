import Header from "./Header";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  icon: LucideIcon;
  backHref?: string;
}

export default function DashboardPageLayout({
  children,
  title,
  icon,
  backHref,
}: DashboardLayoutProps) {
  return (
    <>
      <Header title={title} icon={icon} backHref={backHref} />

      <section className="mt-6">{children}</section>
    </>
  );
}
