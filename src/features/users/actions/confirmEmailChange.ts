"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { EmailChangeResult } from "../types/email.types";
import {
  verificationCodeSchema,
  type VerificationCodeValues,
} from "../schema/email.schema";

const API_URL = process.env.API_URL;

export default async function confirmEmailChange(values: VerificationCodeValues): Promise<EmailChangeResult> {
  const validation = verificationCodeSchema.safeParse(values);

  if (!validation.success) {
    return {
      ok: false,
      message: validation.error.issues[0]?.message ?? "Invalid code.",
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
    const response = await fetch(`${API_URL}/api/users/email/confirm`, {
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
          : "Email verification failed.";

      return { ok: false, message };
    }

    revalidatePath("/account/profile");

    return {
      ok: true,
      message: "Your email address has been updated successfully.",
    };
  } catch {
    return {
      ok: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
