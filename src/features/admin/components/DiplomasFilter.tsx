'use client'

import Link from "next/link";
import { ChevronsDownUp, ChevronsUpDown, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

interface DiplomasFiltersProps {
  search: string;
  immutable: string;
  sortBy?: string;
  sortOrder?: string;
}

export default function DiplomasFilters({
  search,
  immutable,
  sortBy,
  sortOrder,
}: DiplomasFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  return (
    <section className="overflow-hidden rounded-lg border border-gray-200 bg-white font-mono">
      <div className="flex items-center justify-between bg-blue-600 px-4 py-2 text-white">
        <h2 className="flex items-center gap-2 text-sm font-medium">
          <SlidersHorizontal size={16} />
          Search & Filters
        </h2>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="flex items-center justify-center gap-1 cursor-pointer text-sm hover:text-blue-100"
        >
          {isExpanded ? (
            <ChevronsDownUp size={14} />
          ) : (
            <ChevronsUpDown size={14} />
          )}
          {isExpanded ? "Hide" : "Show"}
        </button>
      </div>

      {isExpanded && (
        <form action="/diplomasList" method="GET" className="space-y-3 p-4">
          {/* when press Apply filter the browser collect all the form elements which have names only and sent them in the GET http */}
          <input type="hidden" name="sortBy" value={sortBy ?? ""} />

          <input type="hidden" name="sortOrder" value={sortOrder ?? ""} />

          <input
            type="search"
            name="search"
            defaultValue={search}
            maxLength={200}
            placeholder="Search by title"
            className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <select
            name="immutable"
            defaultValue={immutable}
            className="h-10 w-full max-w-xs rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="">None</option>
            <option value="true">Immutable</option>
            <option value="false">Mutable</option>
          </select>

          <div className="flex items-center justify-end gap-5 pt-2">
            <Link
              href="/diplomasList"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Clear
            </Link>

            <button
              type="submit"
              className="rounded-md bg-gray-200 cursor-pointer px-6 py-2 text-sm font-medium text-gray-800 transition hover:bg-gray-300"
            >
              Apply
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
