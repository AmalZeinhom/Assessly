"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { UpdateExamPayload } from "../types/exams.type";

export type UpdateExamResult = { ok: true } | { ok: false; message: string };

const API_URL = process.env.API_URL;

export async function updateExam(
  id: string,
  values: UpdateExamPayload,
): Promise<UpdateExamResult> {
  if (!API_URL) {
    return { ok: false, message: "Server configuration error." };
  }

  const title = values.title.trim();
  const description = values.description.trim();
  const image = values.image.trim();
  const diplomaId = values.diplomaId.trim();

  if (
    !id ||
    !title ||
    !description ||
    !image ||
    !diplomaId ||
    !Number.isInteger(values.duration) ||
    values.duration <= 0
  ) {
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

    const response = await fetch(
      `${API_URL}/api/exams/${encodeURIComponent(id)}`,
      {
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
          duration: values.duration,
          diplomaId,
        }),
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        message: result?.message ?? "Failed to update exam.",
      };
    }

    revalidatePath("/examsList");
    revalidatePath(`/examsList/${id}`);
    revalidatePath(`/examsList/${id}/edit`);

    return { ok: true };
  } catch (error) {
    console.error("Update Exam Error:", error);

    return {
      ok: false,
      message: "Network error. Please try again.",
    };
  }
}
