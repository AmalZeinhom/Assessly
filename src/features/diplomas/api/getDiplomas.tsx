import { cookies } from "next/headers";
import {
  Diploma,
  PaginationMetadata,
  DiplomaResponse,
  GetDiplomaParams,
} from "../types/diploma.types";

export type GetDiplomasResult =
  | { ok: true; data: Diploma[]; metadata: PaginationMetadata }
  | { ok: false; message: string };

const API_URL = process.env.API_URL;

export async function getDiplomas({
  page = 1,
  limit = 12,
  sortBy,
  sortOrder,
  immutable,
  search,
  
  // GetDiplomaParams = {} => the curly braces presents a default value for the parameter. you can call the function without passing any arguments.
}: GetDiplomaParams = {}): Promise<GetDiplomasResult> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        ok: false,
        message: "Your session has expired, Please log in again",
      };
    }

    if (!API_URL) {
      return {
        ok: false,
        message: "API URL is not configured.",
      };
    }

    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });

    if (sortBy) params.set("sortBy", sortBy);
    if (sortOrder) params.set("sortOrder", sortOrder);

    if (immutable !== undefined) {
      params.set("immutable", String(immutable));
    }

    // "?" this for make the trim() if the search() is not === undefined or null or empty string
    if (search?.trim()) {
      // Add the parameter to the URLSearchParams object with the trimmed search value
      params.set("search", search.trim());
    }

    const response = await fetch(
      `${API_URL}/api/diplomas?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        // cache: "no-store" is used to ensure that the response is not cached by the browser or any intermediate caches. This is important for API requests where you want to always get the most up-to-date data from the server, especially when dealing with dynamic content like diplomas that may change frequently.
        cache: "no-store",
      },
    );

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
      metadata: result.payload.metadata,
    };
  } catch (error) {
    console.error("Get Diplomas Error:", error);

    return {
      ok: false,
      message: "Network issue, Please check your internet connection",
    };
  }
}
