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
  backButton?: boolean;
}

export default function DashboardPageLayout({
  children,
  title,
  label,
  icon,
  backHref,
  backButton,
}: DashboardLayoutProps) {
  return (
    <>
      <Breadcrumbs items={[{ label: label }]} />

      <Header
        title={title}
        icon={icon}
        backHref={backHref}
        backButton={backButton}
      />

      <section className="mt-4 min-w-0 sm:mt-6">{children}</section>
    </>
  );
}
