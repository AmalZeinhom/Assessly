import Link from "next/link";
import { AuditLogAction, AuditLogActor, AuditLogCategory, AuditLogSortBy } from "../types/auditLog.types";
import SearchFilters from "@/components/ui/filters/SearchFilter";



interface AuditLogsFiltersProps {
  actors: AuditLogActor[];
  searchParams: {
    category?: string;
    action?: string;
    actorUserId?: string;
    sortBy?: string;
    sortOrder?: string;
    search?: string;
  };
}

const categories: AuditLogCategory[] = [
  "DIPLOMA",
  "EXAM",
  "QUESTION",
  "USER",
  "SYSTEM",
];

const actions: AuditLogAction[] = [
  "CREATE",
  "UPDATE",
  "DELETE",
  "SET_IMMUTABLE",
  "SEED_DATA",
];

const sortFields: {
  label: string;
  value: AuditLogSortBy;
}[] = [
  { label: "Action", value: "action" },
  { label: "User", value: "user" },
  { label: "Entity", value: "entity" },
  { label: "Date", value: "createdAt" },
];

export default function AuditLogsFilters({
  actors,
  searchParams,
}: AuditLogsFiltersProps) {
  return (
    <SearchFilters title="Search & Filters">
      <form action="/auditLog" method="GET" className="space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label
              htmlFor="search"
              className="mb-1.5 block text-xs font-medium text-gray-600"
            >
              Search
            </label>

            <input
              id="search"
              name="search"
              type="search"
              maxLength={200}
              defaultValue={searchParams.search ?? ""}
              placeholder="Search username, email, entity..."
              className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="category"
              className="mb-1.5 block text-xs font-medium text-gray-600"
            >
              Category
            </label>

            <select
              id="category"
              name="category"
              defaultValue={searchParams.category ?? ""}
              className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">All categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="action"
              className="mb-1.5 block text-xs font-medium text-gray-600"
            >
              Action
            </label>

            <select
              id="action"
              name="action"
              defaultValue={searchParams.action ?? ""}
              className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">All actions</option>

              {actions.map((action) => (
                <option key={action} value={action}>
                  {action.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="actorUserId"
              className="mb-1.5 block text-xs font-medium text-gray-600"
            >
              User
            </label>

            <select
              id="actorUserId"
              name="actorUserId"
              defaultValue={searchParams.actorUserId ?? ""}
              className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">All users</option>

              {actors.map((actor) => (
                <option key={actor.id} value={actor.id}>
                  {actor.username} ({actor.role})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-gray-100 pt-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="grid grid-cols-2 gap-3 sm:w-80">
            <div>
              <label
                htmlFor="sortBy"
                className="mb-1.5 block text-xs font-medium text-gray-600"
              >
                Sort by
              </label>

              <select
                id="sortBy"
                name="sortBy"
                defaultValue={searchParams.sortBy || "createdAt"}
                className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500"
              >
                {sortFields.map((field) => (
                  <option key={field.value} value={field.value}>
                    {field.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sortOrder"
                className="mb-1.5 block text-xs font-medium text-gray-600"
              >
                Order
              </label>

              <select
                id="sortOrder"
                name="sortOrder"
                defaultValue={searchParams.sortOrder || "desc"}
                className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Link
              href="/auditLog"
              className="rounded-md px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
            >
              Clear
            </Link>

            <button
              type="submit"
              className="rounded-md cursor-pointer bg-gray-200 px-5 py-2 text-sm font-medium text-gray-900 transition hover:bg-gray-300"
            >
              Apply
            </button>
          </div>
        </div>
      </form>
    </SearchFilters>
  );
}
