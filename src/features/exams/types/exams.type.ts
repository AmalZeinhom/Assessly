export type ExamSortBy = "title" | "createdAt" | "questions";
export type SortOrder = "asc" | "desc";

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
  } | null;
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

export interface ExamDetailsResponse {
  status: boolean;
  code: number;
  payload: {
    exam: Exam;
  };
  message?: string;
}

export interface UpdateExamPayload {
  title: string;
  description: string;
  image: string;
  duration: number;
  diplomaId: string;
}

export type CreateExamPayload = UpdateExamPayload;

export interface GetExamsParams {
  diplomaId?: string;
  immutable?: boolean;
  page?: number;
  limit?: number;
  sortBy?: ExamSortBy;
  sortOrder?: SortOrder;
  search?: string;
}

export interface ExamQuestion {
  id: string;
  text: string;
  examId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}