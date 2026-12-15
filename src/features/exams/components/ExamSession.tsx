"use client";

import Timer from "@/components/ui/timer/Timer";
import submitExam from "@/features/submission/api/SubmitExam";
import { useRouter } from "next/navigation";
import { useState } from "react";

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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const router = useRouter();

  const totalQuestions = questions.length;

  if (totalQuestions === 0) {
    return <p>No questions available for this exam.</p>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswerId = selectedAnswers[currentQuestion.id];

  const allQuestionsAnswered = questions.every((question) =>
    Boolean(selectedAnswers[question.id]),
  );

  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  function handleSelectAnswer(answerId: string) {
    setSelectedAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion.id]: answerId,
    }));
  }

  function handleNext() {
    if (!isLastQuestion) {
      setCurrentQuestionIndex((previous) => previous + 1);
    }
  }

  function handlePrevious() {
    if (!isFirstQuestion) {
      setCurrentQuestionIndex((previous) => previous - 1);
    }
  }

  async function handleSubmit() {
    if (isSubmitting) return;

    // selectedAnswers are an object, but the API is waiting an array. So we used (Object.keys) to convert from object to array
    if (Object.keys(selectedAnswers).length !== totalQuestions) {
      setSubmitError("Please answer all questions before submitting.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const storageKey = `exam-${examId}-startedAt`;
      const storedStartedAt = sessionStorage.getItem(storageKey);

      if (!storedStartedAt) {
        throw new Error("Exam start time not found.");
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
        startedAt: new Date(Number(storedStartedAt)).toISOString(),
      });

      const submissionId = result.payload.submission.id;

      sessionStorage.removeItem(storageKey);

      router.push(
        `/diplomas/${diplomaId}/exams/${examId}/answers/${submissionId}`,
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2 px-3">
        <div className="flex items-center justify-between gap-4">
          <h1 className="min-w-0 text-lg font-medium font-mono text-gray-800">
            {diplomaTitle} - {examTitle}
          </h1>

          <div className="flex shrink-0 items-center gap-3 font-mono">
            <span className="text-[11px] text-gray-500">
              Question{" "}
              <span className="font-bold text-blue-600">
                {currentQuestionIndex + 1}
              </span>{" "}
              of {totalQuestions}
            </span>
            <div className="h-8 w-px bg-gray-200" aria-hidden="true" />
            <Timer examId={examId} durationMinutes={durationMinutes} />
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

      <div className="space-y-5 font-mono rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-blue-600">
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
                aria-pressed={isSelected}
                className={`w-full rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-gray-200 hover:border-blue-400"
                }`}
              >
                <span className="mr-3 font-semibold">
                  {String.fromCharCode(65 + index)}.
                </span>

                {answer.text}
              </button>
            );
          })}
        </div>
      </div>

      <footer className="flex justify-between">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isFirstQuestion || isSubmitting}
          className="rounded-lg border px-5 py-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <button
          type="button"
          onClick={isLastQuestion ? handleSubmit : handleNext}
          disabled={isSubmitting || (isLastQuestion && !allQuestionsAnswered)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSubmitting ? "Submitting..." : isLastQuestion ? "Submit" : "Next"}
        </button>
      </footer>

      {submitError && (
        <p role="alert" className="text-sm text-red-600 text-center">
          {submitError}
        </p>
      )}

      {isLastQuestion && !allQuestionsAnswered && (
        <p className="text-sm text-gray-500 text-center">
          Please answer all questions before submitting.
        </p>
      )}
    </section>
  );
}
