"use client";

import { UserCircle, Lock, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  {
    label: "Profile",
    href: "profile",
    icon: UserCircle,
  },
  {
    label: "Change Password",
    href: "change-password",
    icon: Lock,
  },
];

interface AccountSidebarProps {
  baseHref?: string;
}

export default function AccountSidebar({
  baseHref = "/account",
}: AccountSidebarProps) {
  const pathName = usePathname();

  return (
    <nav className="mx-3 flex min-w-0 flex-row gap-2 overflow-x-auto rounded-lg border border-dashed border-gray-300 bg-white p-2 md:min-h-dvh md:flex-col md:gap-3 md:px-4 md:py-7">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const href = `${baseHref}/${item.href}`;

        const isActive =
          href === "/diplomas"
            ? pathName.startsWith("/diplomas")
            : pathName === href;

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`
              flex h-10 shrink-0 items-center gap-3 rounded-lg border px-3 text-sm transition-colors md:w-full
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

      <button
        className="mt-0 flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-50 px-3 text-red-600 transition-colors hover:bg-red-100 md:mt-auto"
        type="button"
      >
        <LogOut size={16} className="text-red-600 -scale-x-100" />
        Logout
      </button>
    </nav>
  );
}
