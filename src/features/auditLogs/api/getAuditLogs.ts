import { cookies } from "next/headers";
import { AuditLogsQuery, AuditLogsResponse } from "../types/auditLog.types";



const API_URL = process.env.API_URL;

export default async function getAuditLogs(
  query: AuditLogsQuery = {},
): Promise<AuditLogsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  if (!API_URL) {
    throw new Error("API_URL is not configured.");
  }

  const params = new URLSearchParams();

  params.set("page", String(query.page ?? 1));
  params.set("limit", String(query.limit ?? 20));

  if (query.category) params.set("category", query.category);
  if (query.action) params.set("action", query.action);
  if (query.actorUserId) {
    params.set("actorUserId", query.actorUserId);
  }
  if (query.sortBy) params.set("sortBy", query.sortBy);
  if (query.sortOrder) params.set("sortOrder", query.sortOrder);

  const search = query.search?.trim();

  if (search) {
    params.set("search", search);
  }

  const response = await fetch(
    `${API_URL}/api/admin/audit-logs?${params.toString()}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  const result: AuditLogsResponse = await response.json();

  if (!response.ok || !result.status) {
    throw new Error("Failed to fetch audit logs.");
  }

  return result;
}
