"use server";

import { registerSchema, RegisterValues } from "../schemas/register.schema";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type RegisterActionResult =
  | { ok: true }
  | {
      ok: false;
      code:
        | "INVALID_INPUT"
        | "VALIDATION_OR_VERIFICATION"
        | "ALREADY_REGISTERED"
        | "NETWORK"
        | "UNKNOWN";
    };

export async function registerAction(
  values: RegisterValues,
): Promise<RegisterActionResult> {
  // Client Validation isn't enough, we need to validate on the server as well
  const parsed = registerSchema.safeParse(values);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };

  if (!API_URL) {
    console.log("API_URL is not set");
    return { ok: false, code: "UNKNOWN" };
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsed.data),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return { ok: false, code: "NETWORK" };
  }

  if (!response.ok) {
    switch (response.status) {
      case 400:
        return { ok: false, code: "VALIDATION_OR_VERIFICATION" };
      case 409:
        return { ok: false, code: "ALREADY_REGISTERED" };
      default:
        return { ok: false, code: "UNKNOWN" };
    }
  }

  return { ok: true };
}
