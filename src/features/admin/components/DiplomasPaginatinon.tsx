import Link from "next/link";

interface DiplomasPaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  search: string;
  immutable?: string;
  sortBy?: string;
  sortOrder?: string;
}

export default function DiplomasPagination({
  page,
  totalPages,
  total,
  limit,
  search,
  immutable,
  sortBy,
  sortOrder,
}: DiplomasPaginationProps) {
  const params = new URLSearchParams();

  params.set("page", String(page));

  if (search) params.set("search", search);
  if (immutable !== undefined && immutable !== "")
    params.set("immutable", immutable);
  if (sortBy) params.set("sortBy", sortBy);
  if (sortOrder) params.set("sortOrder", sortOrder);

  const getPageUrl = (nextPage: number) => {
    // this is fo preserving query parameters, copy the current parameter instead of create a new one. this is usefull to change the page number without delete the search, filter and sort results.
    const nextParams = new URLSearchParams(params);
    nextParams.set("page", String(nextPage)); //change the page number only

    return `/diplomasList?${nextParams.toString()}`; // return a URL 
  };

  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 font-mono">
      <p className="text-sm text-gray-600">
        <span className="font-medium text-gray-900">
          {start} - {end}
        </span>{" "}
        of {total}
      </p>

      <div className="flex items-center gap-1">
        <Link
          href={getPageUrl(Math.max(1, page - 1))}
          aria-disabled={page <= 1}
          className={`rounded-md border px-3 py-2 text-sm ${
            page <= 1 ? "pointer-events-none opacity-40" : "hover:bg-gray-100"
          }`}
        >
          Previous
        </Link>

        <span className="px-3 text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>

        <Link
          href={getPageUrl(Math.min(totalPages, page + 1))}
          aria-disabled={page >= totalPages}
          className={`rounded-md border px-3 py-2 text-sm ${
            page >= totalPages
              ? "pointer-events-none opacity-40"
              : "hover:bg-gray-100"
          }`}
        >
          Next
        </Link>
      </div>

      <Link
        href="/diplomasList/new"
        className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600"
      >
        + Add New Diploma
      </Link>
    </div>
  );
}
