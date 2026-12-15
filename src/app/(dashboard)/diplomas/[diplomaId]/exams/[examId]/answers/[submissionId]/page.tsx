import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleHelp, RotateCcw, FolderOpen } from "lucide-react";

import DashboardPageLayout from "@/components/layout/Dashboard/DashboardPageLayout";
import getSubmissionById from "@/features/submission/api/getSubmissionById";
import getDiplomaById from "@/features/diplomas/api/getDiplomaById";

interface ResultsPageProps {
  params: Promise<{
    diplomaId: string;
    examId: string;
    submissionId: string;
  }>;
}

export default async function AnswerssPage({ params }: ResultsPageProps) {
  const { diplomaId, examId, submissionId } = await params;

  const [submissionResult, diplomaResult] = await Promise.all([
    getSubmissionById(submissionId),
    getDiplomaById(diplomaId),
  ]);

  const { submission, analytics } = submissionResult.payload;
  const diplomaTitle = diplomaResult.payload.diploma.title;

  // Make sure the submission belongs to this exam.
  if (submission.examId !== examId) {
    notFound();
  }

  const { totalQuestions, correctAnswers, wrongAnswers } = submission;

  const correctPercentage =
    totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;

  const donutBackground = `conic-gradient(
    #10b981 0% ${correctPercentage}%,
    #ef4444 ${correctPercentage}% 100%
  )`;

  const restartUrl = `/diplomas/${diplomaId}/exams/${examId}`;
  const exploreUrl = `/diplomas/${diplomaId}/exams`;

  return (
    <DashboardPageLayout
      title={`${submission.examTitle} Questions`}
      icon={CircleHelp}
      label={`Diplomas / ${diplomaTitle} / ${submission.examTitle}`}
      backHref= {`/diplomas/${diplomaId}/exams/${examId}`}
    >
      <main  className="space-y-7 mx-6 bg-white">
        <div className="p-6">
          <section className="space-y-2">
            <div className="flex items-center justify-between gap-4 text-xs text-gray-500">
              <p>
                {diplomaTitle} - {submission.examTitle} Quiz
              </p>

              <p className="shrink-0">
                Question{" "}
                <span className="font-bold text-blue-600">
                  {totalQuestions}
                </span>{" "}
                of {totalQuestions}
              </p>
            </div>

            <div className="h-3 overflow-hidden bg-blue-100">
              <div
                className="h-full w-full bg-blue-600"
                role="progressbar"
                aria-label="Exam completion"
                aria-valuemin={0}
                aria-valuemax={totalQuestions}
                aria-valuenow={totalQuestions}
              />
            </div>
          </section>

          
          <section className="space-y-3 mt-5">
            <h2 className="text-lg font-bold text-blue-600">Results:</h2>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[195px_minmax(0,1fr)]">
              
              <aside className="flex min-h-91.25 flex-col items-center justify-center gap-6 border border-blue-100 bg-blue-50 p-5">
                
                <div
                  className="relative size-36 shrink-0 rounded-full"
                  style={{ background: donutBackground }}
                  role="img"
                  aria-label={`${correctAnswers} correct and ${wrongAnswers} incorrect answers`}
                >
                  <div className="absolute inset-[18%] rounded-full bg-blue-50" />
                </div>

                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="size-3 bg-emerald-500" />
                    <span>
                      Correct: <strong>{correctAnswers}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="size-3 bg-red-500" />
                    <span>
                      Incorrect: <strong>{wrongAnswers}</strong>
                    </span>
                  </div>
                </div>
              </aside>

              
              <div className="space-y-4 border border-dashed border-gray-200 p-3">
                {analytics.map((item) => {
                  const isCorrect = item.isCorrect;

                  return (
                    <article key={item.questionId} className="space-y-2">
                      <h3 className="font-mono text-sm font-bold text-blue-600">
                        {item.questionText}
                      </h3>

                      
                      <div
                        className={`flex min-h-10 items-center gap-3 px-3 py-2 ${
                          isCorrect ? "bg-emerald-50" : "bg-red-50"
                        }`}
                      >
                        <span
                          className={`flex size-3 shrink-0 items-center justify-center rounded-full border ${
                            isCorrect ? "border-emerald-600" : "border-red-600"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              isCorrect ? "bg-emerald-600" : "bg-red-600"
                            }`}
                          />
                        </span>

                        <p className="text-xs text-gray-700">
                          {item.selectedAnswer?.text ?? "Not answered"}
                        </p>
                      </div>

                     
                      {!isCorrect && (
                        <div className="flex min-h-10 items-center gap-3 bg-emerald-50 px-3 py-2">
                          <span className="size-3 shrink-0 rounded-full border border-emerald-600" />

                          <p className="text-xs text-gray-700">
                            {item.correctAnswer.text}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          
          <footer className="grid grid-cols-1 gap-3 sm:grid-cols-2 mt-7">
            <Link
              href={restartUrl}
              className="flex min-h-10 items-center justify-center gap-2 bg-gray-200 px-4 py-2 text-sm text-gray-800 transition-colors hover:bg-gray-300"
            >
              <RotateCcw size={14} />
              Restart
            </Link>

            <Link
              href={exploreUrl}
              className="flex min-h-10 items-center justify-center gap-2 bg-blue-600 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-700"
            >
              <FolderOpen size={14} />
              Explore
            </Link>
          </footer>
        </div>
      </main>
    </DashboardPageLayout>
  );
}
