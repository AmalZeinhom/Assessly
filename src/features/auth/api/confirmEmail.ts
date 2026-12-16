'use server'

import { ConfirmEmailValues } from "../schemas/confirmEmail.schema";

const API_URL = process.env.API_URL;

export type ConfirmEmailResulte =
  | { ok: true; message: string }
  | { ok: false; code: "UNKNOWN" | "NETWORK" };

export async function confirmEmail(
  values: ConfirmEmailValues,
): Promise<ConfirmEmailResulte> {
  try {
    const response = await fetch(
      `${API_URL}/api/auth/confirm-email-verification`, 
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      },
    );

    if (!response.ok) {
      return { ok: false, code: "UNKNOWN" };
    }

    const data: { message: string } = await response.json();

    return {
      ok: true,
      message: data.message,
    };
  } catch {
    return { ok: false, code: "NETWORK" };
  }
}
