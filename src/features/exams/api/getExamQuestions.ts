import { cookies } from "next/headers";
import { QuestionsResponse } from "../types/questions.type";

const API_URL = process.env.API_URL;

export default async function getExamQuestions(
  examId: string,
): Promise<QuestionsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  const response = await fetch(
    `${API_URL}/api/questions/exam/${encodeURIComponent(examId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch exam questions: ${response.status}`);
  }

   const result: QuestionsResponse = await response.json();

  return result;
}
