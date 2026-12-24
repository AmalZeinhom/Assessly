import { cookies } from "next/headers";
import { AuditLogDetailsResponse } from "../types/auditLog.types";


const API_URL = process.env.API_URL;

export default async function getAuditLogById(
  id: string,
): Promise<AuditLogDetailsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  if (!API_URL) {
    throw new Error("API_URL is not configured.");
  }

  const response = await fetch(
    `${API_URL}/api/admin/audit-logs/${encodeURIComponent(id)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  const result: AuditLogDetailsResponse = await response.json();

  if (!response.ok || !result.status || !result.payload?.auditLog) {
    throw new Error("Failed to fetch audit log details.");
  }

  return result;
}
