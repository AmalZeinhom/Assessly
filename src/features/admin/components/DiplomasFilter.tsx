import Link from "next/link";
import SearchFilters from "@/components/ui/filters/SearchFilter";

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
  return (
    <SearchFilters>
      <form action="/diplomasList" method="GET" className="space-y-3">
        <input type="hidden" name="page" value="1" />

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
            className="cursor-pointer rounded-md bg-gray-200 px-6 py-2 text-sm font-medium text-gray-800 transition hover:bg-gray-300"
          >
            Apply
          </button>
        </div>
      </form>
    </SearchFilters>
  );
}
