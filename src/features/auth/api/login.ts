

import type { LoginValues } from "../schemas/login.schema";

export type LoginResult =
  | { ok: true }
  | {
      ok: false;
      code: "INVALID" | "UNVERIFIED" | "NETWORK" | "UNKNOWN";
    };

export async function login(values: LoginValues): Promise<LoginResult> {
  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (response.ok) {
      return { ok: true };
    }

    switch (response.status) {
      case 401:
        return { ok: false, code: "INVALID" };

      case 403:
        return { ok: false, code: "UNVERIFIED" };

      default:
        return { ok: false, code: "UNKNOWN" };
    }
  } catch {
    return { ok: false, code: "NETWORK" };
  }
}
