

import type { LoginValues } from "../schemas/login.schema";
import type { UserRole } from "@/features/dashboard/types/user.types";

export type LoginResult =
  | { ok: true; role: UserRole }
  | {
      ok: false;
      code: "INVALID" | "UNVERIFIED" | "NETWORK" | "UNKNOWN";
    };

function isUserRole(value: unknown): value is UserRole {
  return value === "USER" || value === "ADMIN" || value === "SUPER_ADMIN";
}

export async function login(values: LoginValues): Promise<LoginResult> {
  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      switch (response.status) {
        case 401:
          return { ok: false, code: "INVALID" };

        case 403:
          return { ok: false, code: "UNVERIFIED" };

        default:
          return { ok: false, code: "UNKNOWN" };
      }
    }

    let result: unknown;
    try {
      result = await response.json();
    } catch {
      return { ok: false, code: "UNKNOWN" };
    }

    if (
      typeof result !== "object" ||
      result === null ||
      !("user" in result) ||
      typeof result.user !== "object" ||
      result.user === null ||
      !("role" in result.user) ||
      !isUserRole(result.user.role)
    ) {
      return { ok: false, code: "UNKNOWN" };
    }

    return { ok: true, role: result.user.role };
  } catch {
    return { ok: false, code: "NETWORK" };
  }
}
