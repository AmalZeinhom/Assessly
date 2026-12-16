"use server";

import { cookies } from "next/headers";
import {
  changePasswordSchema,
  ChangePasswordValues,
} from "../schema/changePassword.schema";

export type ChangePasswordResult =
  | { ok: true; message: string }
  | {
      ok: false;
      code: "UNAUTHORIZED" | "INVALID_INPUT" | "NETWORK" | "UNKNOWN";
      message: string;
    };

const API_URL = process.env.API_URL;

export async function changePassword(
  values: ChangePasswordValues,
): Promise<ChangePasswordResult> {
  const parsed = changePasswordSchema.safeParse(values);

  if (!parsed.success) {
    return {
      ok: false,
      code: "INVALID_INPUT",
      message: "Please check your password fields.",
    };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    return {
      ok: false,
      code: "UNAUTHORIZED",
      message: "Your session has expired. Please log in again.",
    };
  }

  if (!API_URL) {
    return {
      ok: false,
      code: "UNKNOWN",
      message: "Server configuration error.",
    };
  }

  try {
    const response = await fetch(`${API_URL}/api/users/change-password`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        code: response.status === 401 ? "UNAUTHORIZED" : "UNKNOWN",
        message: data?.message ?? "Failed to change password.",
      };
    }

    return {
      ok: true,
      message: data?.message ?? "Password changed successfully.",
    };
  } catch {
    return {
      ok: false,
      code: "NETWORK",
      message: "Unable to connect to the server.",
    };
  }
}
