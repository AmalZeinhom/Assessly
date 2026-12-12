import Header from "./Header";
import Breadcrumbs from "./Breadcrumbs";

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
      <Breadcrumbs
        items={[{ label: title }]}
      />

      <Header title={title} icon={icon} backHref={backHref} />

      <section className="mt-6">{children}</section>
    </>
  );
}
