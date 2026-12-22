"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const API_URL = process.env.API_URL;

export type DeleteExamResult = { ok: true } | { ok: false; message: string };

export async function deleteExam(examId: string): Promise<DeleteExamResult> {
  try {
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
        message: "API_URL is not configured.",
      };
    }

    const response = await fetch(`${API_URL}/api/exams/${examId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        message: result?.message ?? "Failed to delete exam. Please try again.",
      };
    }

    revalidatePath("/examsList");

    return { ok: true };
  } catch (error) {
    console.error("Delete Exam Error:", error);

    return {
      ok: false,
      message: "Network issue. Please check your connection.",
    };
  }
}
