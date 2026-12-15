import type { SubmitExamPayload, SubmitExamResponse } from "../types/submission.types";

export default async function submitExam(
  payload: SubmitExamPayload,
): Promise<SubmitExamResponse> {
  const response = await fetch("/api/submissions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok || !result.status) {
    throw new Error(result.message || "Failed to submit exam.");
  }

  return result;
}
