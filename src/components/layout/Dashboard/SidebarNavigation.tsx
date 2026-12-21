"use client"

import { GraduationCap, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  {
    label: "Diplomas",
    href: "/diplomas",
    icon: GraduationCap,
  },
  {
    label: "Account Settings",
    href: "/account/profile",
    icon: UserRound,
  },
];
export default function SidebarNavigation() {
    const pathName = usePathname()

  return (
    <nav className="mt-10 flex flex-col gap-3">
      {navigationItems.map((item) => {
        const Icon = item.icon;

        // pathName.startsWith means that if the current path starts with the href of the navigation item, it will be considered active. This is useful for highlighting the active navigation item in the sidebar.
        const isActive =
          item.href === "/diplomas"
            ? pathName.startsWith("/diplomas")
            : pathName.startsWith("/account");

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
                  ? "border-blue-500 bg-blue-100 text-blue-600"
                  : "border-transparent text-gray-500 hover:bg-blue-50"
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
