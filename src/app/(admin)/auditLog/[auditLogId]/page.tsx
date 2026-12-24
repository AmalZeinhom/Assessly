import getAuditLogById from "@/features/auditLogs/api/getAuditLogById";
import AuditLogDetails from "@/features/auditLogs/components/AuditLogDetails";
import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";
import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";

interface AuditLogDetailsPageProps {
  params: Promise<{
    auditLogId: string;
  }>;
}

export const dynamic = "force-dynamic";

export default async function AuditLogDetailsPage({
  params,
}: AuditLogDetailsPageProps) {
  const { auditLogId } = await params;

  const [response, user] = await Promise.all([
    getAuditLogById(auditLogId),
    getCurrentUser(),
  ]);

  const auditLog = response.payload.auditLog;
  const entityTitle = auditLog.entityType
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
  const actionTitle = auditLog.action
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
  const title = `${entityTitle} ${actionTitle} By ${auditLog.actorUsername}`;

  const isSuperAdmin = user?.role === "SUPER_ADMIN";

  return (
    <>
      <AdminBreadcrumbs currentLabel={title} />
      <AuditLogDetails
        auditLog={auditLog}
        isSuperAdmin={isSuperAdmin}
        title={title}
      />
    </>
  );
}
