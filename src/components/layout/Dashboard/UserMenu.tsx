"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { LayoutGrid, LogOut, MoreVertical, UserRound } from "lucide-react";

import { logout } from "@/features/auth/actions/logout.action";

interface UserMenuProps {
  accountHref: string;
  applicationHref: string;
}

interface MenuPosition {
  top: number;
  left: number;
}

export default function UserMenu({
  accountHref,
  applicationHref,
}: UserMenuProps) {
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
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
          ? Math.max(gap, triggerRect.top - menuRect.height - gap)
          : Math.max(
              gap,
              Math.min(
                triggerRect.bottom + gap,
                window.innerHeight - menuRect.height - gap,
              ),
            ),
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

  async function handleLogout() {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await logout();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout Error:", error);
      setLogoutError("Unable to log out. Please try again.");
      setIsLoggingOut(false);
    }
  }

  return (
    <div className="relative z-50">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open account menu"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="sidebar-user-menu"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded text-gray-400 transition hover:bg-gray-500/10 hover:text-gray-600"
      >
        <MoreVertical size={18} />
      </button>

      {isOpen &&
        createPortal(
          <>
            <button
              type="button"
              aria-label="Close account menu"
              className="fixed inset-0 z-40 cursor-default"
              onClick={() => setIsOpen(false)}
            />

            <div
              ref={menuRef}
              id="sidebar-user-menu"
              role="menu"
              aria-label="Account menu"
              className="fixed z-50 w-56 overflow-hidden rounded-md border border-gray-200 bg-white text-gray-700 shadow-lg"
              style={{
                top: menuPosition?.top ?? 0,
                left: menuPosition?.left ?? 0,
                visibility: menuPosition ? "visible" : "hidden",
              }}
            >
              <Link
                role="menuitem"
                href={accountHref}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 border-b border-gray-100 px-4 py-4 text-sm transition hover:bg-gray-50"
              >
                <UserRound size={18} className="text-gray-400" />
                Account
              </Link>

              <Link
                role="menuitem"
                href={applicationHref}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 border-b border-gray-100 px-4 py-4 text-sm transition hover:bg-gray-50"
              >
                <LayoutGrid size={18} className="text-gray-400" />
                Application
              </Link>

              <button
                role="menuitem"
                type="button"
                disabled={isLoggingOut}
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-4 text-left text-sm text-red-500 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-60"
              >
                <LogOut size={18} />
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>

              {logoutError && (
                <p
                  role="alert"
                  className="border-t border-red-100 p-3 text-xs text-red-600"
                >
                  {logoutError}
                </p>
              )}
            </div>
          </>,
          document.body,
        )}
    </div>
  );
}
