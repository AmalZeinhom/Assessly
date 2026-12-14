export interface Diploma {
  id: string;
  title: string;
  description: string;
  image: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface DiplomaResponse {
  status: boolean;
  code: number;
  payload: {
    data: Diploma[];
    metadata: PaginationMetadata;
  };
  message?: string;
}

export interface GetDiplomaParams {
  page?: number;
  limit?: number;
  sortBy?: "title" | "createdAt";
  sortOrder?: "asc" | "desc";
  immutable?: boolean;
  search?: string;
}

export interface DiplomaDetailsResponse {
  status: boolean;
  code: number;
  payload: {
    diploma: Diploma;
  };
  message?: string;
}