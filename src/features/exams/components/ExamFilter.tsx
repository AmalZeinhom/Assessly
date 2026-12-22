"use client";

import SearchFilters from "@/components/ui/filters/SearchFilter";
import { Diploma } from "@/features/diplomas/types/diploma.types";
import Link from "next/link";

interface ExamsFiltersProps {
  search: string;
  immutable: string;
  sortBy: string;
  sortOrder: string;
  diplomaId: string;
  diplomas: Diploma[];
}

export default function ExamsFilters({
  search,
  immutable,
  diplomaId,
  diplomas,
}: ExamsFiltersProps) {
  return (
    <SearchFilters>
      <form action="/examsList" method="GET" className="space-y-3">
        <input type="hidden" name="page" value="1" />

        <input
          type="search"
          name="search"
          defaultValue={search}
          maxLength={200}
          placeholder="Search by title"
          className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <div className="flex flex-wrap gap-4">
          <select
            name="diplomaId"
            defaultValue={diplomaId}
            className="h-10 w-full max-w-xs rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="">All Diplomas</option>

            {diplomas.map((diploma) => (
              <option key={diploma.id} value={diploma.id}>
                {diploma.title}
              </option>
            ))}
          </select>
          <select
            name="immutable"
            defaultValue={immutable}
            className="h-10 w-full max-w-xs rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="">None</option>
            <option value="true">Immutable</option>
            <option value="false">Mutable</option>
          </select>
        </div>

        <div className="flex items-center justify-end gap-5 pt-2">
          <Link
            href="/examsList"
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Clear
          </Link>

          <button
            type="submit"
            className="cursor-pointer rounded-md bg-gray-200 px-6 py-2 text-sm font-medium text-gray-800 transition hover:bg-gray-300"
          >
            Apply
          </button>
        </div>
      </form>
    </SearchFilters>
  );
}
