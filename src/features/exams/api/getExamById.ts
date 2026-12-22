import { cookies } from "next/headers";
import type { Exam, ExamDetailsResponse } from "../types/exams.type";

const API_URL = process.env.API_URL;

export default async function getExamById(
  examId: string,
): Promise<Exam | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  if (!API_URL) {
    throw new Error("API_URL is not configured.");
  }

  const response = await fetch(
    `${API_URL}/api/exams/${encodeURIComponent(examId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  if (response.status === 404) {
    return null;
  }

  const result: ExamDetailsResponse = await response.json();

  if (!response.ok || !result.status || !result.payload?.exam) {
    console.error("Get Exam API Error:", {
      status: response.status,
      requestedId: examId,
      result,
    });
    throw new Error(result.message ?? `Failed to fetch exam: ${response.status}`);
  }

  return result.payload.exam;
}
