'use server'

import { forgotPasswordValues } from "../schemas/forgotPassword.schema";

export type ForgotPasswordResults =
  | { ok: true }
  | { ok: false; code: "NETWORK" | "UNKNOWN" };

const API_URL = process.env.API_URL;

export async function forgotPassword(
  values: forgotPasswordValues,
): Promise<ForgotPasswordResults> {

  const payload = {
    email: values.email,
    redirectUrl: `${window.location.origin}/reset-password`
  }

  try {
    const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return { ok: false, code: "UNKNOWN" };
    }

    return { ok: true };
  } catch {
    return { ok: false, code: "NETWORK" };
  }
}
