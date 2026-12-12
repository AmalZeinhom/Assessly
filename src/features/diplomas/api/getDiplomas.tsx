import { cookies } from "next/headers";
import { Diploma, PaginationMetadata, DiplomaResponse } from "../types/diploma.types";

export type GetDiplomasResult =
  | { ok: true; data: Diploma[]; metadata: PaginationMetadata }
  | { ok: false; message: string };

const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function getDiplomas(): Promise<GetDiplomasResult> {
 try {
    const cookieStore = await cookies()
    const token = cookieStore.get("accessToken")?.value

    if(!token) {
        return {
            ok: false,
            message: "Your session has expired, Please log in again"
        }
    }

    const response = await fetch (`${API_URL}/api/diplomas`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type" : "application/json"
        },
        cache: "no-store"
    });

    const result: DiplomaResponse = await response.json();


    if (!response.ok || !result.status || !result.payload) {
      return {
        ok: false,
        message: result.message ?? "Failed to fetch diplomas.",
      };
    }

    return {
        ok: true,
        data: result.payload.data,
        metadata: result.payload.metadata
    }
 } catch (error) {
    console.error("Get Diplomas Error:", error);

    return {
      ok: false,
      message: "Network issue, Please check your internet connection",
    };
    
 }
}
