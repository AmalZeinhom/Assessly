'use server'

import { forgotPasswordValues } from "../schemas/forgotPassword.schema";

export type ForgotPasswordResults =
  | { ok: true }
  | { ok: false; code: "NETWORK" | "UNKNOWN" };

const API_URL = process.env.API_URL;
const APP_URL = process.env.APP_URL;

export async function forgotPassword(
  values: forgotPasswordValues,
): Promise<ForgotPasswordResults> {

  if (!API_URL || !APP_URL) {
    return { ok: false, code: "UNKNOWN" };
  }

  const payload = {
    email: values.email,
    redirectUrl: `${APP_URL}/reset-password`,
  };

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
