"use client";

import Breadcrumbs from "@/components/layout/Dashboard/Breadcrumbs";
import { usePathname } from "next/navigation";

const breadcrumbLabels: Record<string, string> = {
  diplomasList: "Diplomas",
  examsList: "Exams",
  accountSettings: "Account Settings",
  auditLog: "Audit Log",
  new: "Add New Diploma",
  edit: "Edit Diploma",
};

interface AdminBreadcrumbsProps {
  currentLabel?: string;
}

export default function AdminBreadcrumbs({
  currentLabel,
}: AdminBreadcrumbsProps) {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  const items = segments.map((segment, index) => {
    const isLast = index === segments.length - 1;

    return {
      label:
        isLast && currentLabel
          ? currentLabel
          : (breadcrumbLabels[segment] ?? segment),
      href: isLast ? undefined : `/${segments.slice(0, index + 1).join("/")}`,
    };
  });

  return <Breadcrumbs items={items} />;
}
