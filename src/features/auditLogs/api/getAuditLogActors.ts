import { cookies } from "next/headers";
import { AuditLogActorsResponse } from "../types/auditLog.types";


const API_URL = process.env.API_URL;

export default async function getAuditLogActors(): Promise<AuditLogActorsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  if (!API_URL) {
    throw new Error("API_URL is not configured.");
  }

  const response = await fetch(
    `${API_URL}/api/admin/users?page=1&limit=100&sortBy=username&sortOrder=asc`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  const result: AuditLogActorsResponse = await response.json();

  if (!response.ok || !result.status) {
    throw new Error("Failed to fetch audit log actors.");
  }

  return result;
}
