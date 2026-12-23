import { ExamAnswer } from "@/features/exams/types/questions.type";

export interface SubmitExamPayload {
  examId: string;
  answers: ExamAnswer[];
  startedAt: string;
}

export interface Submission {
  id: string;
  userId: string;
  examId: string;
  examTitle: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  startedAt: string;
  submittedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubmissionDetails extends Submission {
  userId: string;
  exam: {
    id: string;
    title: string;
    duration: number;
  };
  startedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubmissionAnswer {
  id: string;
  text: string;
}

export interface SubmissionAnalytics {
  questionId: string;
  questionText: string;
  selectedAnswer: SubmissionAnswer;
  isCorrect: boolean;
  correctAnswer: SubmissionAnswer;
}

export interface SubmitExamResponse {
  status: boolean;
  code: number;
  payload: {
    submission: Submission;
    analytics: SubmissionAnalytics[];
  };
}

export interface SubmissionDetailsResponse {
  status: boolean;
  code: number;
  payload: {
    submission: SubmissionDetails;
    analytics: SubmissionAnalytics[];
  };
}
