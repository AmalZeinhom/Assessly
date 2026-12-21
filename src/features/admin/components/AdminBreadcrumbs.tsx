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
  diplomaTitle?: string;
}

export default function AdminBreadcrumbs({
  currentLabel,
  diplomaTitle,
}: AdminBreadcrumbsProps) {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  if (
    currentLabel === undefined &&
    segments[0] === "diplomasList" &&
    (segments.length === 2 ||
      (segments.length === 3 && segments[2] === "edit"))
  ) {
    return null;
  }

  const items = segments.map((segment, index) => {
    const isLast = index === segments.length - 1;

    return {
      label:
        isLast && currentLabel
          ? currentLabel
          : index === 1 && segments[0] === "diplomasList" && diplomaTitle
            ? diplomaTitle
          : (breadcrumbLabels[segment] ?? segment),
      href: isLast ? undefined : `/${segments.slice(0, index + 1).join("/")}`,
    };
  });

  return <Breadcrumbs items={items} />;
}
