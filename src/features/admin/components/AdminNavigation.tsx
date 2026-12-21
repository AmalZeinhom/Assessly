"use client";

import { GraduationCap, BookOpenCheck, UserRound, Logs } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  {
    label: "Diplomas",
    href: "/diplomasList",
    icon: GraduationCap,
  },
  {
    label: "Exams",
    href: "/examsList",
    icon: BookOpenCheck,
  },
  {
    label: "Account Settings",
    href: "/accountSettings",
    icon: UserRound,
  },
  {
    label: "Audit Log",
    href: "/auditLog",
    icon: Logs,
  },
];

export default function AdminNavigation() {
  const path = usePathname();

  return (
    <nav className="mt-10 flex flex-col gap-3">
      {navigationItems.map((item) => {
        const Icon = item.icon;

        const isActive = path.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`
              flex h-9.5 items-center gap-3
              border px-3 text-sm transition-colors rounded-lg
              ${
                isActive
                  ? "border-gray-400 bg-gray-700 text-surface"
                  : "border-transparent text-surface hover:bg-gray-700"
              }
            `}
          >
            <Icon size={16} strokeWidth={1.5} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
