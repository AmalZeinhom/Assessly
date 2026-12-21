"use server";

import { cookies } from "next/headers";

const API_URL = process.env.API_URL;

export type DeleteDiplomaResult =
  | { ok: true; message: string }
  | {
      ok: false;
      code:
        | "UNAUTHENTICATED"
        | "FORBIDDEN"
        | "NOT_FOUND"
        | "NETWORK"
        | "UNKNOWN";
      message: string;
    };

export async function deleteDiploma(
  diplomaId: string,
): Promise<DeleteDiplomaResult> {
  if (!API_URL) {
    return {
      ok: false,
      code: "UNKNOWN",
      message: "API configuration is missing.",
    };
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        ok: false,
        code: "UNAUTHENTICATED",
        message: "Your session has expired. Please log in again.",
      };
    }

    const response = await fetch(
      `${API_URL}/api/diplomas/${encodeURIComponent(diplomaId)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );

    if (response.status === 401) {
      return {
        ok: false,
        code: "UNAUTHENTICATED",
        message: "Your session has expired. Please log in again.",
      };
    }

    if (response.status === 403) {
      return {
        ok: false,
        code: "FORBIDDEN",
        message: "You don't have permission to delete this diploma.",
      };
    }

    if (response.status === 404) {
      return {
        ok: false,
        code: "NOT_FOUND",
        message: "This diploma could not be found.",
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        code: "UNKNOWN",
        message: "Failed to delete diploma. Please try again.",
      };
    }

    const data: { message: string } = await response.json();

    return {
      ok: true,
      message: data.message,
    };
  } catch {
    return {
      ok: false,
      code: "NETWORK",
      message: "Network error. Please check your connection.",
    };
  }
}
