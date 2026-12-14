import Header from "./Header";
import Breadcrumbs from "./Breadcrumbs";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  label: string;
  icon: LucideIcon;
  backHref?: string;
}

export default function DashboardPageLayout({
  children,
  title,
  label,
  icon,
  backHref,
}: DashboardLayoutProps) {
  return (
    <>
      <Breadcrumbs
        items={[{ label: label }]}
      />

      <Header title={title} icon={icon} backHref={backHref} />

      <section className="mt-6">{children}</section>
    </>
  );
}
