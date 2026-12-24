"use server";

import { cookies } from "next/headers";

const API_URL = process.env.API_URL;

interface ActionResult {
  ok: boolean;
  message: string;
}

export async function deleteAuditLog(id: string): Promise<ActionResult> {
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

    const response = await fetch(
      `${API_URL}/api/admin/audit-logs/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );

    const result = await response.json();

    if (!response.ok || !result.status) {
      return {
        ok: false,
        message: result.message || "Failed to delete audit log.",
      };
    }

    return {
      ok: true,
      message: result.message || "Audit log deleted successfully.",
    };
  } catch {
    return {
      ok: false,
      message: "Something went wrong while deleting the audit log.",
    };
  }
}
