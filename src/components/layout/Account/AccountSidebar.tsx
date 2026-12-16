"use client";

import { UserCircle, Lock, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  {
    label: "Profile",
    href: "/account/profile",
    icon: UserCircle,
  },
  {
    label: "Change Password",
    href: "/account/change-password",
    icon: Lock,
  },
];
export default function AccountSidebar() {
  const pathName = usePathname();

  return (
    <nav className="min-h-dvh flex flex-col gap-3 mx-3 rounded-lg px-4 py-7 border border-dashed border-gray-300 bg-white">
      {navigationItems.map((item) => {
        const Icon = item.icon;

        const isActive =
          item.href === "/diplomas"
            ? pathName.startsWith("/diplomas")
            : pathName === item.href;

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

      <button
        className="bg-red-50 text-red-600 rounded-lg mt-auto flex justify-center items-center gap-2 h-9.5 px-3 cursor-pointer hover:bg-red-100 transition-colors"
        type="button"
      >
        <LogOut size={16} className="text-red-600 -scale-x-100" />
        Logout
      </button>
    </nav>
  );
}
