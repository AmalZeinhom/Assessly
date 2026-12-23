import { Question } from "@/features/exams/types/questions.type";

export interface QuestionDetails extends Question {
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
