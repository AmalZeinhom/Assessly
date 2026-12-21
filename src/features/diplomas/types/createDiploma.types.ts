export interface CreateDiplomaPayload {
  title: string;
  description: string;
  image: string;
}

export type UploadImageResult =
  | { ok: true; url: string }
  | { ok: false; message: string };

export type CreateDiplomaResult = { ok: true } | { ok: false; message: string };

export interface UploadImageResponse {
  status: boolean;
  code: number;
  message?: string;
  payload?: {
    url: string;
  };
}