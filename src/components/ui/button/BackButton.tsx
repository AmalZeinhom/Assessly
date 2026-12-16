"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

interface BackButtonProps {
  fallbackHref?: string;
}

export default function BackButton({
  fallbackHref = "/diplomas",
}: BackButtonProps) {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.replace(fallbackHref);
    }
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go Back"
      className="flex h-15 w-9.5 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-blue-500 text-blue-600 transition-colors hover:bg-blue-50"
    >
      <ChevronLeft size={20} />
    </button>
  );
}
