"use client";

import { useState, type ReactNode } from "react";
import {
  ChevronsDownUp,
  ChevronsUpDown,
  SlidersHorizontal,
} from "lucide-react";

interface SearchFiltersProps {
  children: ReactNode;
  title?: string;
  defaultExpanded?: boolean;
}

export default function SearchFilters({
  children,
  title = "Search & Filters",
  defaultExpanded = true,
}: SearchFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <section className="overflow-hidden rounded-lg border border-gray-200 bg-white font-mono">
      <div className="flex items-center justify-between bg-blue-600 px-4 py-2 text-white">
        <h2 className="flex items-center gap-2 text-sm font-medium">
          <SlidersHorizontal size={16} />
          {title}
        </h2>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="flex cursor-pointer items-center justify-center gap-1 text-sm hover:text-blue-100"
        >
          {isExpanded ? (
            <ChevronsDownUp size={14} />
          ) : (
            <ChevronsUpDown size={14} />
          )}

          {isExpanded ? "Hide" : "Show"}
        </button>
      </div>

      {isExpanded && <div className="space-y-3 p-4">{children}</div>}
    </section>
  );
}
