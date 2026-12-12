// import { cookies } from "next/headers";
// import { User } from "../types/user.types";

// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// export async function getCurrentUser(): Promise<User | null> {
//   const cookieStore = await cookies();
//   const token = cookieStore.get("accessToken")?.value;

//   if (!token) return null;

//   try {
//     const response = await fetch(`${API_URL}/api/users/profile`, {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//       cache: "no-store",
//     });

//     if (!response.ok) {
//       console.error("Failed to fetch current user:", response.status);
//       return null;
//     }

//     const result = await response.json();

//     return result.user ?? result.data?.user ?? result.data ?? result;
//   } catch (error) {
//     console.error("Get current user error:", error);
//     return null;
//   }
// }

import { cookies } from "next/headers";
import { User } from "../types/user.types";

interface ProfileResponse {
  payload: {
    user: User;
  };
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) return null;

  try {
    const response = await fetch(`${API_URL}/api/users/profile`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Profile API failed:", response.status);
      return null;
    }

    const result: ProfileResponse = await response.json();

    return result.payload.user;
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}
