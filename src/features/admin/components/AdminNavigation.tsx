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
    <nav className="col-span-2 flex min-w-0 flex-row gap-2 overflow-x-auto py-1 lg:mt-10 lg:w-full lg:flex-col lg:gap-3 lg:overflow-visible">
      {navigationItems.map((item) => {
        const Icon = item.icon;

        const isActive = path.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`
              flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-3 text-sm transition-colors lg:w-full lg:gap-3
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
