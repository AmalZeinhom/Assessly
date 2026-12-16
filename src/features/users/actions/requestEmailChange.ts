"use server";

import { emailSchema, type EmailValues } from './../schema/email.schema';

import { cookies } from "next/headers";

import type { EmailChangeResult } from "../types/email.types";

const API_URL = process.env.API_URL;

export default async function requestEmailChange(values: EmailValues): Promise<EmailChangeResult> {
  const validation = emailSchema.safeParse(values);

  if (!validation.success) {
    return {
      ok: false,
      message: validation.error.issues[0]?.message ?? "Invalid email address.",
    };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    return {
      ok: false,
      message: "Your session has expired. Please log in again.",
    };
  }

  if (!API_URL) {
    return { ok: false, message: "Server configuration error." };
  }

  try {
    const response = await fetch(`${API_URL}/api/users/email/request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(validation.data),
      cache: "no-store",
    });

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const message =
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string"
          ? data.message
          : "Unable to request an email change.";

      return { ok: false, message };
    }

    return {
      ok: true,
      message: "Verification code sent to your new email address.",
    };
  } catch {
    return {
      ok: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
