export interface Exam {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: number;
  questionsCount: number;
  diplomaId: string;
  diploma: {
    id: string;
    title: string;
  };
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExamPaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ExamsResponse {
  status: boolean;
  code: number;
  payload: {
    data: Exam[];
    metadata: ExamPaginationMetadata;
  };
  message?: string;
}

export interface GetExamsParams {
  diplomaId: string;
  immutable?: boolean;
  page?: number;
  limit?: number;
  sortBy?: "title" | "createdAt" | "questions";
  sortOrder?: "asc" | "desc";
  search?: string;
}