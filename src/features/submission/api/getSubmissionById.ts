import { cookies } from "next/headers";
import type { SubmissionDetailsResponse } from "../types/submission.types";

const API_URL = process.env.API_URL;

export default async function getSubmissionById(
  submissionId: string,
): Promise<SubmissionDetailsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  const response = await fetch(
    `${API_URL}/api/submissions/${encodeURIComponent(submissionId)}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? "Submission not found."
        : `Failed to fetch submission: ${response.status}`,
    );
  }

  const result: SubmissionDetailsResponse = await response.json();

  if (!result.status) {
    throw new Error("Unable to load submission details.");
  }

  return result;
}
