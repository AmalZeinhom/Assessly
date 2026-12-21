"use server";

import { cookies } from "next/headers";
import type { UploadImageResponse, UploadImageResult } from "../types/createDiploma.types";

const API_URL = process.env.API_URL;

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];

export async function uploadDiplomaImage(
  file: File,
): Promise<UploadImageResult> {
  if (!API_URL) {
    return { ok: false, message: "Server configuration error." };
  }

  if (!file || file.size === 0) {
    return { ok: false, message: "Please select an image." };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { ok: false, message: "Image size must not exceed 5MB." };
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      ok: false,
      message: "Only JPEG, PNG, GIF and WEBP images are allowed.",
    };
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        ok: false,
        message: "Your session has expired. Please log in again.",
      };
    }

    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(`${API_URL}/api/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
      cache: "no-store",
    });

    const result: UploadImageResponse =  await response.json();

    if (!response.ok || !result.status || !result.payload?.url) {
      return {
        ok: false,
        message: result.message ?? "Failed to upload image.",
      };
    }

    return {
      ok: true,
      url: result.payload.url,
    };
  } catch (error) {
    console.error("Upload Diploma Image Error:", error);

    return {
      ok: false,
      message: "Network error. Please try again.",
    };
  }
}
