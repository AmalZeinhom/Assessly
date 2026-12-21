  import { cookies } from "next/headers";
  import { UpdateProfileResponse } from "../types/profile.types";

  const API_URL = process.env.API_URL;

  export default async function getUserProfile(): Promise<UpdateProfileResponse> {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      throw new Error("Unauthorized: Access token is missing.");
    }

    const response = await fetch(`${API_URL}/api/users/profile`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch user profile: ${response.status}`);
    }

    return response.json();
  }
