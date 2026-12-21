import DiplomasFilters from "@/features/admin/components/DiplomasFilter";
import DiplomasPaginatinon from "@/features/admin/components/DiplomasPaginatinon";
import DiplomasTable from "@/features/admin/components/DiplomasTable";
import { getDiplomas } from "@/features/diplomas/api/getDiplomas";


interface DiplomasPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    immutable?: string;
    sortBy?: string;
    sortOrder?: string;
  }>;
}

export default async function DiplomasList({
  searchParams,
}: DiplomasPageProps) {
  const query = await searchParams;

  const pageNumber = Number(query.page);
  const page = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;

  const search = query.search?.trim().slice(0, 200) ?? "";

  const immutable =
    query.immutable === "true"
      ? true
      : query.immutable === "false"
        ? false
        : undefined;
  const immutableValue = immutable === undefined ? "" : String(immutable);

  const sortBy =
    query.sortBy === "title" || query.sortBy === "createdAt"
      ? query.sortBy
      : undefined;

  const sortOrder =
    query.sortOrder === "asc" || query.sortOrder === "desc"
      ? query.sortOrder
      : undefined;

  const result = await getDiplomas({
    page,
    limit: 12,
    search,
    immutable,
    sortBy,
    sortOrder,
  });

  if (!result.ok) {
    return (
      <div className="p-6">
        <p className="text-sm text-red-600">{result.message}</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-30 border-b border-gray-200 bg-white px-5 py-3">
        <DiplomasPaginatinon
          page={result.metadata.page}
          totalPages={result.metadata.totalPages}
          total={result.metadata.total}
          limit={result.metadata.limit}
          search={search}
          immutable={query.immutable}
          sortBy={sortBy}
          sortOrder={sortOrder}
        />
      </div>

      <div className="space-y-5 p-5">
        <DiplomasFilters
          search={search}
          immutable={immutableValue}
          sortBy={sortBy}
          sortOrder={sortOrder}
        />

        <DiplomasTable
          diplomas={result.data}
          sortBy={sortBy}
          sortOrder={sortOrder}
          search={search}
          immutable={query.immutable}
        />
      </div>
    </section>
  );
}
