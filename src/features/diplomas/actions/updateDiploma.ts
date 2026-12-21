"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { CreateDiplomaPayload } from "../types/createDiploma.types";

export type UpdateDiplomaResult = { ok: true } | { ok: false; message: string };

const API_URL = process.env.API_URL;

export async function updateDiploma(
  id: string,
  values: CreateDiplomaPayload,
): Promise<UpdateDiplomaResult> {
  if (!API_URL) {
    return { ok: false, message: "Server configuration error." };
  }

  const title = values.title.trim();
  const description = values.description.trim();
  const image = values.image.trim();

  if (!id || !title || !description || !image) {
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

    const response = await fetch(`${API_URL}/api/diplomas/${id}`, {
      method: "PUT",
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
        message: result?.message ?? "Failed to update diploma.",
      };
    }

    revalidatePath("/diplomasList");
    revalidatePath(`/diplomasList/${id}/edit`);

    return { ok: true };
  } catch (error) {
    console.error("Update Diploma Error:", error);

    return {
      ok: false,
      message: "Network error. Please try again.",
    };
  }
}
