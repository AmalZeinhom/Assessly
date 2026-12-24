import Pagination from "@/components/ui/pagination/Pagination";
import { getDiplomas } from "@/features/diplomas/api/getDiplomas";
import getExams from "@/features/exams/api/getExams";
import ExamsFilters from "@/features/exams/components/ExamFilter";
import ExamsTable from "@/features/exams/components/ExamTable";
import type { ExamSortBy, SortOrder } from "@/features/exams/types/exams.type";

interface ExamsListPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    immutable?: string;
    sortBy?: string;
    sortOrder?: string;
    diplomaId?: string;
  }>;
}

const validSortFields: ExamSortBy[] = ["title", "questions", "createdAt"];

export default async function ExamsListPage({
  searchParams,
}: ExamsListPageProps) {
  const params = await searchParams;

  const pageNumber = Number(params.page);
  const page = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;

  const sortBy = validSortFields.includes(params.sortBy as ExamSortBy)
    ? (params.sortBy as ExamSortBy)
    : undefined;

  const sortOrder: SortOrder = params.sortOrder === "asc" ? "asc" : "desc";

  const search = params.search?.trim() ?? "";

  const immutable =
    params.immutable === "true"
      ? true
      : params.immutable === "false"
        ? false
        : undefined;

  const immutableValue = immutable === undefined ? "" : String(immutable);

  const diplomaId = params.diplomaId ?? "";

  const [examsResult, diplomasResult] = await Promise.all([
    getExams({
      page,
      limit: 12,
      search,
      immutable,
      sortBy,
      sortOrder,
      diplomaId: diplomaId || undefined,
    }),
    getDiplomas({ page: 1, limit: 100 }),
  ]);

  if (!examsResult.status || !examsResult.payload?.metadata) {
    return (
      <div className="p-5 text-red-600">
        Failed to load exams. Please try again.
      </div>
    );
  }

  if (!diplomasResult.ok) {
    return (
      <div className="p-5 text-red-600">
        Failed to load diplomas. Please try again.
      </div>
    );
  }

  const { data: exams, metadata } = examsResult.payload;
  const diplomas = diplomasResult.data;

  return (
    <div className="min-h-screen bg-gray-50 font-mono">
      <div className="sticky top-0 z-30 border-b border-gray-200 bg-white px-3 py-3 sm:px-5">
        <Pagination
          basePath="/examsList"
          page={metadata.page}
          totalPages={metadata.totalPages}
          total={metadata.total}
          limit={metadata.limit}
          searchParams={{
            search,
            immutableValue,
            sortBy,
            sortOrder,
            diplomaId,
          }}
          actionHref="/examsList/new"
          actionLabel="+ Create New Exam"
        />
      </div>

      <div className="space-y-5 p-3 sm:p-5">
        <ExamsFilters
          search={search}
          immutable={immutableValue}
          sortBy={sortBy ?? ""}
          sortOrder={sortOrder}
          diplomaId={diplomaId}
          diplomas={diplomas}
        />

        <ExamsTable
          exams={exams}
          sortBy={sortBy}
          sortOrder={sortOrder}
          search={search}
          immutable={immutableValue}
          diplomaId={diplomaId || undefined}
        />
      </div>
    </div>
  );
}
