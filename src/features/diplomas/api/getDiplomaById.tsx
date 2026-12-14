import { cookies } from "next/headers";
import { DiplomaDetailsResponse } from "../types/diploma.types";

const API_URL = process.env.API_URL;

export default async function getDiplomaById(
  id: string,
): Promise<DiplomaDetailsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    throw new Error("Unauthorized: Access token is missing.");
  }

  const response = await fetch(`${API_URL}/api/diplomas/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch diploma: ${response.status}`);
  }

  return response.json();
}
