"use server";

import { cookies } from "next/headers";

const API_URL = process.env.API_URL;

interface ClearAuditLogsResult {
  ok: boolean;
  message: string;
  deletedCount?: number;
}

export async function clearAuditLogs(): Promise<ClearAuditLogsResult> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        ok: false,
        message: "Unauthorized.",
      };
    }

    if (!API_URL) {
      return {
        ok: false,
        message: "API_URL is not configured.",
      };
    }

    const response = await fetch(`${API_URL}/api/admin/audit-logs`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.status) {
      return {
        ok: false,
        message: result.message || "Failed to clear audit logs.",
      };
    }

    return {
      ok: true,
      message: "All audit logs have been cleared.",
      deletedCount: result.payload?.deletedCount ?? 0,
    };
  } catch {
    return {
      ok: false,
      message: "Something went wrong while clearing audit logs.",
    };
  }
}
