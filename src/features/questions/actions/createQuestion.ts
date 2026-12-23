"use server";

import { cookies } from "next/headers";
import type {
  CreateQuestionInput,
  CreateQuestionsBulkInput,
} from "../types/createQuestion.types";

const API_URL = process.env.API_URL;

export type CreateQuestionResult = { ok: true } | { ok: false; message: string };

function validateQuestion(
  question: CreateQuestionInput,
  minimumAnswers: number,
): string | null {
  if (
    !question ||
    typeof question.text !== "string" ||
    !Array.isArray(question.answers)
  ) {
    return "Complete the question and its answers before saving.";
  }

  if (!question.text.trim()) {
    return "Enter a question headline.";
  }

  if (question.answers.length < minimumAnswers) {
    return minimumAnswers === 1
      ? "Add at least one answer."
      : "Each bulk question needs at least two answers.";
  }


  if (
    question.answers.some(
      (answer) =>
        !answer ||
        typeof answer.text !== "string" ||
        typeof answer.isCorrect !== "boolean",
    )
  ) {
    return "Complete each answer with its correct-answer selection.";
  }

  return null;
}

function getErrorMessage(body: unknown): string | null {
  if (
    typeof body === "object" &&
    body !== null &&
    "message" in body &&
    typeof body.message === "string" &&
    body.message.trim()
  ) {
    return body.message;
  }

  return null;
}

async function postQuestions(
  examId: string,
  endpoint: string,
  body: CreateQuestionInput | CreateQuestionsBulkInput,
): Promise<CreateQuestionResult> {
  if (!API_URL) {
    return { ok: false, message: "Server configuration error." };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    return {
      ok: false,
      message: "Your session has expired. Please log in again.",
    };
  }

  try {
    const response = await fetch(
      `${API_URL}/api/questions/exam/${encodeURIComponent(examId)}${endpoint}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      let responseBody: unknown = null;
      try {
        responseBody = await response.json();
      } catch {
        return { ok: false, message: "Something went wrong, please try again later." };
      }

      return {
        ok: false,
        message:
          getErrorMessage(responseBody) ??
          "Failed to create question. Please try again.",
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("Create Question API Error:", error);
    return {
      ok: false,
      message: "Network error. Please check your connection and try again.",
    };
  }
}

export async function createQuestion(
  examId: string,
  question: CreateQuestionInput,
): Promise<CreateQuestionResult> {
  const validationError = validateQuestion(question, 1);
  if (validationError) {
    return { ok: false, message: validationError };
  }

  return postQuestions(examId, "", {
    text: question.text.trim(),
    answers: question.answers.map((answer) => ({
      text: answer.text.trim(),
      isCorrect: answer.isCorrect,
    })),
  });
}

export async function createQuestionsBulk(
  examId: string,
  input: CreateQuestionsBulkInput,
): Promise<CreateQuestionResult> {
  if (!input || !Array.isArray(input.questions) || !input.questions.length) {
    return { ok: false, message: "Add at least one question." };
  }

  for (const question of input.questions) {
    const validationError = validateQuestion(question, 2);
    if (validationError) {
      return { ok: false, message: validationError };
    }
  }

  return postQuestions(examId, "/bulk", {
    questions: input.questions.map((question) => ({
      text: question.text.trim(),
      answers: question.answers.map((answer) => ({
        text: answer.text.trim(),
        isCorrect: answer.isCorrect,
      })),
    })),
  });
}
