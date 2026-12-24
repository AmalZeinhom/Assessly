"use client";

import Timer from "@/components/ui/timer/Timer";
import submitExam from "@/features/submission/api/SubmitExam";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface ExamIdAnswer {
  id: string;
  text: string;
}

interface ExamQuestion {
  id: string;
  text: string;
  answers: ExamIdAnswer[];
}

interface ExamSessionProps {
  examId: string;
  diplomaId: string;
  examTitle: string;
  diplomaTitle: string;
  durationMinutes: number;
  questions: ExamQuestion[];
}

function getStoredAnswers(
  examId: string,
  questions: ExamQuestion[],
): Record<string, string> {
  try {
    const storedAnswers = sessionStorage.getItem(`exam-${examId}-answers`);

    if (!storedAnswers) return {};

    const parsedAnswers: unknown = JSON.parse(storedAnswers);

    if (
      !parsedAnswers ||
      typeof parsedAnswers !== "object" ||
      Array.isArray(parsedAnswers)
    ) {
      return {};
    }

    const validAnswers: Record<string, string> = {};

    for (const question of questions) {
      const answerId = (parsedAnswers as Record<string, unknown>)[question.id];

      const isValidAnswer = question.answers.some(
        (answer) => answer.id === answerId,
      );

      if (typeof answerId === "string" && isValidAnswer) {
        validAnswers[question.id] = answerId;
      }
    }

    return validAnswers;
  } catch {
    return {};
  }
}

export default function ExamSession({
  examId,
  diplomaId,
  examTitle,
  diplomaTitle,
  questions,
  durationMinutes,
}: ExamSessionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});

  const [isAnswersRestored, setIsAnswersRestored] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const submissionLockRef = useRef(false);

  const router = useRouter();

  const totalQuestions = questions.length;

  const answersStorageKey = `exam-${examId}-answers`;
  const startedAtStorageKey = `exam-${examId}-startedAt`;

  // Restore answers from sessionStorage.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const restoredAnswers = getStoredAnswers(examId, questions);

      setSelectedAnswers(restoredAnswers);
      setIsAnswersRestored(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [examId, questions]);

  useEffect(() => {
    if (!isAnswersRestored) return;

    sessionStorage.setItem(answersStorageKey, JSON.stringify(selectedAnswers));
  }, [answersStorageKey, selectedAnswers, isAnswersRestored]);

  if (totalQuestions === 0) {
    return <p>No questions available for this exam.</p>;
  }

  if (!isAnswersRestored) {
    return <p>Restoring your exam...</p>;
  }

  const currentQuestion = questions[currentQuestionIndex];

  const selectedAnswerId = selectedAnswers[currentQuestion.id];

  const allQuestionsAnswered = questions.every((question) =>
    Boolean(selectedAnswers[question.id]),
  );

  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  const isInteractionDisabled = isTimeUp || isSubmitting || isSubmitted;

  function handleSelectAnswer(answerId: string) {
    if (isInteractionDisabled) return;

    setSelectedAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion.id]: answerId,
    }));
  }

  function handleNext() {
    if (isLastQuestion || isInteractionDisabled) return;

    setCurrentQuestionIndex((previous) => previous + 1);
  }

  function handlePrevious() {
    if (isFirstQuestion || isInteractionDisabled) return;

    setCurrentQuestionIndex((previous) => previous - 1);
  }

  async function handleSubmit(reason: "manual" | "timeout") {
    if (submissionLockRef.current || isSubmitted) return;

    if (reason === "manual" && !allQuestionsAnswered) {
      setSubmitError("Please answer all questions before submitting.");
      return;
    }

    submissionLockRef.current = true;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const storedStartedAt = sessionStorage.getItem(startedAtStorageKey);

      if (!storedStartedAt) {
        throw new Error("Exam start time not found.");
      }

      const startedAtTimestamp = Number(storedStartedAt);

      if (!Number.isFinite(startedAtTimestamp) || startedAtTimestamp <= 0) {
        throw new Error("Invalid exam start time.");
      }

      const answers = Object.entries(selectedAnswers).map(
        ([questionId, answerId]) => ({
          questionId,
          answerId,
        }),
      );

      const result = await submitExam({
        examId,
        answers,
        startedAt: new Date(startedAtTimestamp).toISOString(),
      });

      const submissionId = result.payload.submission.id;

      setIsSubmitted(true);

      sessionStorage.removeItem(startedAtStorageKey);
      sessionStorage.removeItem(answersStorageKey);

      router.replace(
        `/diplomas/${diplomaId}/exams/${examId}/answers/${submissionId}`,
      );
    } catch (error) {
      submissionLockRef.current = false;

      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleTimeUp() {
    setIsTimeUp(true);
    void handleSubmit("timeout");
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2 px-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <h1 className="min-w-0 break-words text-base font-medium font-mono text-gray-800 sm:text-lg">
            {diplomaTitle} - {examTitle}
          </h1>

          <div className="flex shrink-0 items-center justify-between gap-3 font-mono sm:justify-start">
            <span className="text-[11px] text-gray-500">
              Question{" "}
              <span className="font-bold text-blue-600">
                {currentQuestionIndex + 1}
              </span>{" "}
              of {totalQuestions}
            </span>

            <div className="h-8 w-px bg-gray-200" aria-hidden="true" />

            <Timer
              examId={examId}
              durationMinutes={durationMinutes}
              onTimeUp={handleTimeUp}
            />
          </div>
        </div>

        <div
          className="h-2.5 overflow-hidden bg-blue-50"
          role="progressbar"
          aria-label="Exam progress"
          aria-valuemin={0}
          aria-valuemax={totalQuestions}
          aria-valuenow={currentQuestionIndex + 1}
        >
          <div
            className="h-full bg-blue-600 transition-all"
            style={{
              width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%`,
            }}
          />
        </div>
      </header>

      <div className="space-y-5 rounded-xl border border-gray-200 p-4 font-mono sm:p-6">
        <h2 className="break-words text-lg font-semibold text-blue-600">
          {currentQuestion.text}
        </h2>

        <div className="space-y-3">
          {currentQuestion.answers.map((answer, index) => {
            const isSelected = selectedAnswerId === answer.id;

            return (
              <button
                key={answer.id}
                type="button"
                onClick={() => handleSelectAnswer(answer.id)}
                disabled={isInteractionDisabled}
                aria-pressed={isSelected}
                className={`flex w-full cursor-pointer items-start gap-2 rounded-lg border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:p-4 ${
                  isSelected
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-gray-200 hover:border-blue-400"
                }`}
              >
                <span className="shrink-0 font-semibold">
                  {String.fromCharCode(65 + index)}.
                </span>

                <span className="min-w-0 break-words">{answer.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      <footer className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isFirstQuestion || isInteractionDisabled}
          className="min-h-11 w-full cursor-pointer rounded-lg border px-5 py-2 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
        >
          Previous
        </button>

        {isTimeUp ? (
          <button
            type="button"
            onClick={() => handleSubmit("timeout")}
            disabled={isSubmitting || isSubmitted}
            className="min-h-11 w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            {isSubmitting ? "Submitting..." : "Retry Submission"}
          </button>
        ) : (
          <button
            type="button"
            onClick={isLastQuestion ? () => handleSubmit("manual") : handleNext}
            disabled={
              isInteractionDisabled || (isLastQuestion && !allQuestionsAnswered)
            }
            className="min-h-11 w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            {isSubmitting
              ? "Submitting..."
              : isLastQuestion
                ? "Submit"
                : "Next"}
          </button>
        )}
      </footer>

      {isTimeUp && isSubmitting && (
        <p role="status" className="text-center text-sm text-amber-600">
          Time is up! Your exam is being submitted automatically...
        </p>
      )}

      {submitError && (
        <p role="alert" className="text-center text-sm text-red-600">
          {isTimeUp
            ? "Automatic submission failed. Please retry."
            : submitError}
        </p>
      )}

      {isLastQuestion && !allQuestionsAnswered && !isTimeUp && (
        <p className="text-center text-sm text-gray-500">
          Please answer all questions before submitting.
        </p>
      )}
    </section>
  );
}
