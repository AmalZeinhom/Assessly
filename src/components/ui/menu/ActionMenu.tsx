"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export interface ActionMenuItem {
  label: string;
  icon: LucideIcon;
  href?: string;
  onClick?: () => void;
  variant: "view" | "edit" | "delete";
  disabled?: boolean;
}

interface ActionMenuProps {
  items: ActionMenuItem[];
}

export default function ActionMenu({ items }: ActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex justify-center">
      <button
        type="button"
        aria-label="Open actions menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-9 w-9 items-center justify-center rounded-md text-gray-500 transition hover:bg-gray-100 cursor-pointer"
      >
        <MoreHorizontal size={20} />
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-20 cursor-pointer"
            onClick={() => setIsOpen(false)}
          />

          <div
            role="menu"
            className="absolute right-0 top-full z-30 mt-2 w-44 rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
          >
            {items.map((item, index) => {
              const Icon = item.icon;

              const itemClassName = `
                flex w-full items-center gap-3 cursor-pointer rounded-md px-3 py-2 text-sm transition
                ${
                  item.variant === "view"
                    ? "text-emerald-700 hover:bg-emerald-50"
                    : item.variant === "edit"
                      ? "text-blue-700 hover:bg-blue-50"
                      : "text-red-600 hover:bg-red-50"
                }
                ${item.disabled ? "cursor-not-allowed opacity-50" : ""}
              `;

              const handleClick = () => {
                setIsOpen(false);
                item.onClick?.();
              };

              return item.href ? (
                <Link
                  key={`${item.label}-${index}`}
                  href={item.href}
                  role="menuitem"
                  aria-disabled={item.disabled}
                  tabIndex={item.disabled ? -1 : undefined}
                  onClick={(event) => {
                    if (item.disabled) {
                      event.preventDefault();
                      return;
                    }

                    handleClick();
                  }}
                  className={itemClassName}
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              ) : (
                <button
                  key={`${item.label}-${index}`}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={handleClick}
                  className={itemClassName}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
