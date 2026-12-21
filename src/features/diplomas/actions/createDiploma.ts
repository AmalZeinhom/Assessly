"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type {
  CreateDiplomaPayload,
  CreateDiplomaResult,
} from "../types/createDiploma.types";

const API_URL = process.env.API_URL;

export async function createDiploma(
  values: CreateDiplomaPayload,
): Promise<CreateDiplomaResult> {
  if (!API_URL) {
    return { ok: false, message: "Server configuration error." };
  }

  const title = values.title.trim();
  const description = values.description.trim();
  const image = values.image.trim();

  if (!title || !description || !image) {
    return {
      ok: false,
      message: "Please complete all required fields.",
    };
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        ok: false,
        message: "Your session has expired. Please log in again.",
      };
    }

    const response = await fetch(`${API_URL}/api/diplomas`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        title,
        description,
        image,
      }),
      cache: "no-store",
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        message: result?.message ?? "Failed to create diploma.",
      };
    }

    //this is for update the diplomas list after creation
    revalidatePath("/diplomasList");

    return { ok: true };
  } catch (error) {
    console.error("Create Diploma Error:", error);

    return {
      ok: false,
      message: "Network error. Please try again.",
    };
  }
}
