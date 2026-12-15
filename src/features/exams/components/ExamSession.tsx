"use client";

import Timer from "@/components/ui/timer/Timer";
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
  examTitle: string;
  diplomaTitle: string;
  durationMintus: number;
  questions: ExamQuestion[];
}

export default function ExamSession({
  examTitle,
  questions,
  diplomaTitle,
  durationMintus,
}: ExamSessionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});

  const currentQuestion = questions[currentQuestionIndex];

  const totalQuestions = questions.length;

  const selectedAnswerId = selectedAnswers[currentQuestion.id];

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

  if (totalQuestions === 0) {
    return <p>No questions available for this exam.</p>;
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
            <Timer examId={examTitle} durationMinutes={durationMintus} />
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
                className={`w-full rounded-lg border p-4 text-left transition-colors ${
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
          disabled={isFirstQuestion}
          className="rounded-lg border px-5 py-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={isLastQuestion}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </footer>
    </section>
  );
}
