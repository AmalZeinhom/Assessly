"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

import { profileSchema } from "../schema/profile.schema";
import type {
  UpdateProfilePayload,
  UpdateProfileResponse,
} from "../types/profile.types";

const API_URL = process.env.API_URL;

export type UpdateProfileResult =
  | { ok: true; user: UpdateProfileResponse["payload"]["user"] }
  | { ok: false; message: string };

export default async function updateUserProfile(
  values: UpdateProfilePayload,
): Promise<UpdateProfileResult> {
  // Validate on the server too
  const validation = profileSchema.safeParse(values);

  if (!validation.success) {
    return {
      ok: false,
      message: "Please check the submitted information.",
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
    return {
      ok: false,
      message: "Server configuration error.",
    };
  }

  try {
    const response = await fetch(`${API_URL}/api/users/profile`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(validation.data),
      cache: "no-store",
    });

    //Read response safely
    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const message =
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string"
          ? data.message
          : "Failed to update your profile.";

      return { ok: false, message };
    }

    //Validate the response structure before accessing user
    if (
      typeof data !== "object" ||
      data === null ||
      !("payload" in data) ||
      typeof data.payload !== "object" ||
      data.payload === null ||
      !("user" in data.payload)
    ) {
      return {
        ok: false,
        message: "Invalid response received from the server.",
      };
    }

    const result = data as UpdateProfileResponse;

    revalidatePath("/account/profile");

    return { ok: true, user: result.payload.user };
  } catch {
    return {
      ok: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
