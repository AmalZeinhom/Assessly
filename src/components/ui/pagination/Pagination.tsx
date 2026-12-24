import Link from "next/link";
import { ReactNode } from "react";

interface PaginationProps {
  basePath: string;
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  searchParams?: Record<string, string | undefined>;
  actionHref?: string;
  actionLabel?: string;
  action?: ReactNode
}

export default function Pagination({
  basePath,
  page,
  totalPages,
  total,
  limit,
  searchParams = {},
  actionHref,
  actionLabel,
  action
}: PaginationProps) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, value);
    }
  });

  const getPageUrl = (nextPage: number) => {
    const nextParams = new URLSearchParams(params);
    nextParams.set("page", String(nextPage));

    return `${basePath}?${nextParams.toString()}`;
  };

  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const isFirstPage = page <= 1;
  const isLastPage = page >= totalPages;

  return (
    <div className="grid grid-cols-1 items-center gap-4 font-mono md:grid-cols-3">
      <p className="text-center text-sm text-gray-600 md:text-left">
        <span className="font-medium text-gray-900">
          {start} - {end}
        </span>{" "}
        of {total}
      </p>

      <div className="flex items-center justify-center gap-1">
        <Link
          href={getPageUrl(Math.max(1, page - 1))}
          aria-disabled={isFirstPage}
          tabIndex={isFirstPage ? -1 : undefined}
          className={`rounded-md border px-3 py-2 text-sm ${
            isFirstPage ? "pointer-events-none opacity-40" : "hover:bg-gray-100"
          }`}
        >
          Previous
        </Link>

        <span className="whitespace-nowrap px-3 text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>

        <Link
          href={getPageUrl(Math.min(totalPages, page + 1))}
          aria-disabled={isLastPage}
          tabIndex={isLastPage ? -1 : undefined}
          className={`rounded-md border px-3 py-2 text-sm ${
            isLastPage ? "pointer-events-none opacity-40" : "hover:bg-gray-100"
          }`}
        >
          Next
        </Link>
      </div>

      <div className="flex justify-center md:justify-end">
        {action ||
          (actionHref && actionLabel && (
            <Link
              href={actionHref}
              className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600"
            >
              {actionLabel}
            </Link>
          ))}
      </div>
    </div>
  );
}
