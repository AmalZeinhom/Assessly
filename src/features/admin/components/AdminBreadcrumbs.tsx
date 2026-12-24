"use client";

import Breadcrumbs from "@/components/layout/Dashboard/Breadcrumbs";
import { usePathname } from "next/navigation";

const breadcrumbLabels: Record<string, string> = {
  diplomasList: "Diplomas",
  examsList: "Exams",
  accountSettings: "Account Settings",
  profile: "Profile",
  "change-password": "Change Password",
  auditLog: "Audit Log",
  edit: "Edit Diploma",
};

interface AdminBreadcrumbsProps {
  currentLabel?: string;
  diplomaTitle?: string;
  examTitle?: string;
  questionTitle?: string;
}

export default function AdminBreadcrumbs({
  currentLabel,
  diplomaTitle,
  examTitle,
  questionTitle,
}: AdminBreadcrumbsProps) {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  const isDiplomaDetailRoute =
    segments[0] === "diplomasList" &&
    (segments.length === 2 ||
      (segments.length === 3 && segments[2] === "edit"));
  const isExamDetailRoute =
    segments[0] === "examsList" &&
    (segments.length === 2 ||
      (segments.length === 3 && segments[2] === "edit"));
  const isQuestionRoute =
    segments[0] === "examsList" && segments[2] === "questions";
  const isAuditLogDetailRoute =
    segments[0] === "auditLog" && segments.length === 2;

  if (
    currentLabel === undefined &&
    (isDiplomaDetailRoute ||
      isExamDetailRoute ||
      isQuestionRoute ||
      isAuditLogDetailRoute)
  ) {
    return null;
  }

  const visibleSegments = segments
    .map((segment, index) => ({ segment, index }))
    .filter(({ segment }) => segment !== "questions");

  const items = visibleSegments.map(({ segment, index }, breadcrumbIndex) => {
    const isLast = breadcrumbIndex === visibleSegments.length - 1;
    let label = breadcrumbLabels[segment] ?? segment;

    if (isLast && currentLabel) {
      label = currentLabel;
    } else if (isLast && segment === "new") {
      label = segments[0] === "examsList" ? "Add New Exam" : "Add New Diploma";
    } else if (index === 1 && segments[0] === "diplomasList" && diplomaTitle) {
      label = diplomaTitle;
    } else if (index === 1 && segments[0] === "examsList" && examTitle) {
      label = examTitle;
    } else if (
      index === 3 &&
      segments[0] === "examsList" &&
      segments[2] === "questions" &&
      questionTitle
    ) {
      label = questionTitle;
    }

    return {
      label,
      href: isLast ? undefined : `/${segments.slice(0, index + 1).join("/")}`,
    };
  });

  return <Breadcrumbs items={items} />;
}
