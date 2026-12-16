"use server"

import { SendEmailValues } from "../schemas/sendEmail.schema";

export type SendEmailResults =
  | { ok: true }
  | { ok: false; code: "NETWORK" | "UNKNOWN" | "EMAIL_EXISTS" };

  const API_URL = process.env.API_URL;

export async function sendEmailVerification(
  values: SendEmailValues,
): Promise<SendEmailResults> {
  try {
    const response = await fetch(`${API_URL}/api/auth/send-email-verification`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (response.ok) {
      return { ok: true };
    }

    if (response.status === 409){
        return {ok: false, code: "EMAIL_EXISTS"}
    }

    return { ok: false, code: "UNKNOWN" };
  } catch {
    return { ok: false, code: "NETWORK" };
  }
}
