'use server'

import { ResetPasswordValues } from "../schemas/resetPassword.schema";

export type ResetPasswordResults =
  | { ok: true }
  | { ok: false; code: "NETWORK" | "UNKNOWN" };

const API_URL = process.env.API_URL;

export async function resetPassword(
  values: ResetPasswordValues,
  token: string
): Promise<ResetPasswordResults> {
  const payload = {
    token,
    newPassword: values.newPassword,
    confirmPassword: values.confirmPassword,
  };

  try {
    const response = await fetch(`${API_URL}/api/auth/reset-password`, {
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
