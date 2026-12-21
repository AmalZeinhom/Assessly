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
      "Content-Type" : "application/json" 
    },
    cache: "no-store",
  });

  const result = await response.json();

if (!response.ok) {
  console.error("Get Diploma API Error:", {
    status: response.status,
    result,
    requestedId: id,
  });

   throw new Error(
    result.message || `Failed to fetch diploma: ${response.status}`,
  );
}

return result;
}