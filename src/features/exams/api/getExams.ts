import { cookies } from "next/headers";
import { ExamsResponse, GetExamsParams } from "../types/exams.type";

const API_URL = process.env.API_URL;

export default async function getExams({
  diplomaId,
  immutable,
  page = 1,
  limit = 12,
  sortBy,
  sortOrder,
  search,
}: GetExamsParams): Promise<ExamsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  const searchParams = new URLSearchParams({
    diplomaId,
    page: String(page),
    limit: String(limit),
  });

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

  return response.json();
}
