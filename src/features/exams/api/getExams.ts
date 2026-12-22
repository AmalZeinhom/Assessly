import { cookies } from "next/headers";
import type { ExamsResponse, GetExamsParams } from "../types/exams.type";

const API_URL = process.env.API_URL;

export default async function getExams({
  diplomaId,
  immutable,
  page = 1,
  limit = 12,
  sortBy,
  sortOrder,
  search,
}: GetExamsParams = {}): Promise<ExamsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  if (!API_URL) {
    throw new Error("API_URL is not configured.");
  }

  const searchParams = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (diplomaId) {
    searchParams.set("diplomaId", diplomaId);
  }

  if (immutable !== undefined) {
    searchParams.set("immutable", String(immutable));
  }

  if (sortBy) searchParams.set("sortBy", sortBy);
  if (sortOrder) searchParams.set("sortOrder", sortOrder);

  if (search?.trim()) {
    searchParams.set("search", search.trim());
  }

  const response = await fetch(
    `${API_URL}/api/exams?${searchParams.toString()}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  const responseText = await response.text();

  let result: ExamsResponse | null = null;

  try {
    result = JSON.parse(responseText) as ExamsResponse;
  } catch {
    console.error("Invalid JSON response:", responseText);
  }

  if (!response.ok || !result?.status) {
    console.error("Exams API Error:", {
      status: response.status,
      url: `${API_URL}/api/exams?${searchParams.toString()}`,
      response: result ?? responseText,
    });

    throw new Error(result?.message ?? "Failed to fetch exams.");
  }

  return result;
}
