import type { Question } from "@/features/exams/types/questions.type";

export interface QuestionAnswerDetails {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuestionDetails extends Omit<Question, "answers"> {
  answers: QuestionAnswerDetails[];
  exam: {
    id: string;
    title: string;
  };
}

export interface QuestionDetailsResponse {
  status: boolean;
  code: number;
  payload: {
    question: QuestionDetails;
  };
}
