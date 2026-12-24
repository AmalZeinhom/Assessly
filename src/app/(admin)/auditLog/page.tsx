import Pagination from "@/components/ui/pagination/Pagination";
import getAuditLogActors from "@/features/auditLogs/api/getAuditLogActors";
import getAuditLogs from "@/features/auditLogs/api/getAuditLogs";
import AuditLogsFilters from "@/features/auditLogs/components/AuditLogsFilters";
import AuditLogsTable from "@/features/auditLogs/components/AuditLogsTable";
import ClearAuditLogsButton from "@/features/auditLogs/components/ClearAuditLogsButton";
import {
  AuditLogAction,
  AuditLogCategory,
  AuditLogSortBy,
  SortOrder,
} from "@/features/auditLogs/types/auditLog.types";
import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";

interface AuditLogsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const dynamic = "force-dynamic";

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

const sortFields: AuditLogSortBy[] = ["action", "user", "entity", "createdAt"];

function getParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined {
  const value = params[key];

  return typeof value === "string" ? value : undefined;
}

function getPositiveNumber(value: string | undefined, fallback: number) {
  const parsed = Number(value);

  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export default async function AuditLogsPage({
  searchParams,
}: AuditLogsPageProps) {
  const params = await searchParams;

  const page = getPositiveNumber(getParam(params, "page"), 1);

  const categoryValue = getParam(params, "category");
  const actionValue = getParam(params, "action");
  const sortByValue = getParam(params, "sortBy");
  const sortOrderValue = getParam(params, "sortOrder");

  const category = categories.includes(categoryValue as AuditLogCategory)
    ? (categoryValue as AuditLogCategory)
    : undefined;

  const action = actions.includes(actionValue as AuditLogAction)
    ? (actionValue as AuditLogAction)
    : undefined;

  const sortBy = sortFields.includes(sortByValue as AuditLogSortBy)
    ? (sortByValue as AuditLogSortBy)
    : "createdAt";

  const sortOrder: SortOrder = sortOrderValue === "asc" ? "asc" : "desc";

  const search = getParam(params, "search")?.trim();
  const actorUserId = getParam(params, "actorUserId");

  const [logsResponse, actorsResponse, user] = await Promise.all([
    getAuditLogs({
      page,
      limit: 20,
      category,
      action,
      actorUserId,
      sortBy,
      sortOrder,
      search,
    }),
    getAuditLogActors(),
    getCurrentUser(),
  ]);

  const { data: logs, metadata } = logsResponse.payload;

  const isSuperAdmin = user?.role === "SUPER_ADMIN";

  const currentSearchParams = {
    limit: "20",
    category,
    action,
    actorUserId,
    sortBy,
    sortOrder,
    search,
  };

  return (
    <main className="space-y-5 px-4 py-5 md:px-6">
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <Pagination
          basePath="/auditLog"
          page={metadata.page}
          totalPages={metadata.totalPages}
          total={metadata.total}
          limit={metadata.limit}
          searchParams={currentSearchParams}
          action={
            isSuperAdmin ? (
              <ClearAuditLogsButton disabled={metadata.total === 0} />
            ) : null
          }
        />
      </div>

      <AuditLogsFilters
        actors={actorsResponse.payload.data}
        searchParams={{
          category,
          action,
          actorUserId,
          sortBy,
          sortOrder,
          search,
        }}
      />

      <AuditLogsTable logs={logs} isSuperAdmin={isSuperAdmin} />
    </main>
  );
}
