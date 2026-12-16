"use server"

import { cookies } from "next/headers";

export type DeleteProfileResult =
  | { ok: true; code: "DELETED" }
  | { ok: false; code: "FORBIDDEN" | "NETWORK" | "UNKNOWN" };

const API_URL = process.env.API_URL;

export async function deleteUserProfile(): Promise<DeleteProfileResult> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if(!token){
    return {ok: false, code: "FORBIDDEN"}
  }

  try {
    const response = await fetch(`${API_URL}/api/users/account`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      },
      cache: "no-store"
    });

    if (response.status === 403) {
      return { ok: false, code: "FORBIDDEN" };
    }

    if(!response.ok) {
      return { ok: false, code: "UNKNOWN" };
    }

    return { ok: true, code: "DELETED" };
  } catch {
    return { ok: false, code: "NETWORK" };
  }
}
