"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { createPortal } from "react-dom";

export interface ActionMenuItem {
  label: string;
  icon: LucideIcon;
  href?: string;
  onClick?: () => void;
  variant: "view" | "edit" | "delete" | "add";
  disabled?: boolean;
}

interface ActionMenuProps {
  items: ActionMenuItem[];
}

export default function ActionMenu({ items }: ActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      if (!trigger || !menu) return;

      const triggerRect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const gap = 8;
      const placeAbove =
        window.innerHeight - triggerRect.bottom < menuRect.height + gap &&
        triggerRect.top >= menuRect.height + gap;

      setMenuPosition({
        top: placeAbove
          ? triggerRect.top - menuRect.height - gap
          : triggerRect.bottom + gap,
        left: Math.max(
          gap,
          Math.min(
            triggerRect.right - menuRect.width,
            window.innerWidth - menuRect.width - gap,
          ),
        ),
      });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen]);

  return (
    <div className="relative flex justify-center z-50">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open actions menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-gray-500 transition hover:bg-gray-100"
      >
        <MoreHorizontal size={20} />
      </button>

      {isOpen && (
        createPortal(
          <>
            <button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-40 cursor-pointer"
              onClick={() => setIsOpen(false)}
            />

            <div
              ref={menuRef}
              className="fixed z-50 w-44 rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
              style={{
                top: menuPosition?.top ?? 0,
                left: menuPosition?.left ?? 0,
                visibility: menuPosition ? "visible" : "hidden",
              }}
            >
              {items.map((item, index) => {
                const Icon = item.icon;

                const itemClassName = `
                flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition
                ${item.variant === "view" ? "text-emerald-700 hover:bg-emerald-50" : ""}
                ${item.variant === "edit" ? "text-blue-700 hover:bg-blue-50" : ""}
                ${item.variant === "add" ? "text-indigo-700 hover:bg-indigo-50" : ""}
                ${item.variant === "delete" ? "text-red-600 hover:bg-red-50" : ""}
                ${item.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
              `;

                const handleClick = () => {
                  setIsOpen(false);
                  item.onClick?.();
                };

                return item.href ? (
                  <Link
                    key={`${item.label}-${index}`}
                    href={item.disabled ? "#" : item.href}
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
          </>,
          document.body,
        )
      )}
    </div>
  );
}
