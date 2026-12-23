import { cookies } from "next/headers";

import type { QuestionDetailsResponse } from "../types/questionId.types";

const API_URL = process.env.API_URL;

export default async function getQuestionById(
  questionId: string,
): Promise<QuestionDetailsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  if (!API_URL) {
    throw new Error("API_URL is not configured.");
  }

  const response = await fetch(
    `${API_URL}/api/questions/${encodeURIComponent(questionId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  const result = await response.json();

   console.log("Question Details API Response:", result);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Question not found.");
    }

    throw new Error(`Failed to fetch question: ${response.status}`);
  }

  return result;
}
