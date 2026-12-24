"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  PencilLine,
  ShieldCheck,
  Trash,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import Button from "@/components/ui/button/Button";
import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";
import { deleteExam } from "@/features/exams/actions/deleteExam";
import type { Exam } from "@/features/exams/types/exams.type";
import ExamQuestions from "./ExamQuestions";
import { deleteQuestion } from "../actions/deleteQuestion";
import { Question } from "../types/questions.type";

interface ExamDetailsProps {
  exam: Exam;
  questions: Question[];
  isSuperAdmin: boolean;
}

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

export default function ExamDetails({
  exam,
  isSuperAdmin,
  questions,
}: ExamDetailsProps) {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(
    null,
  );
  const [isDeletingQuestion, setIsDeletingQuestion] = useState(false);
  const [questionDeleteError, setQuestionDeleteError] = useState("");

  const handleDeleteExam = async () => {
    setIsDeleting(true);
    setError("");

    try {
      const result = await deleteExam(exam.id);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      router.push("/examsList");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteQuestion = async () => {
    if (!selectedQuestion) return;

    setIsDeletingQuestion(true);
    setQuestionDeleteError("");

    try {
      const result = await deleteQuestion(selectedQuestion.id);

      if (!result.ok) {
        setQuestionDeleteError(result.message);
        return;
      }

      setSelectedQuestion(null);
      router.refresh();
    } catch {
      setQuestionDeleteError("Something went wrong. Please try again.");
    } finally {
      setIsDeletingQuestion(false);
    }
  };

  return (
    <>
      <section className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
          <Link
            href="/examsList"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Exams
          </Link>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              href={`/examsList/${exam.id}/edit`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:w-auto"
            >
              <PencilLine size={16} />
              Edit Exam
            </Link>

            <Button
              variant="distructive"
              onClick={() => {
                setError("");
                setIsDialogOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg"
            >
              <Trash size={16} />
              Delete
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)]">
          <article className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
            <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
              {exam.image ? (
                <Image
                  src={exam.image}
                  alt={exam.title}
                  fill
                  sizes="(max-width: 1280px) 100vw, 65vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-gray-400">
                  No image
                </div>
              )}
            </div>

            <div className="space-y-5 p-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Exam
                </span>
                <h1 className="mt-2 text-2xl font-bold text-gray-900">
                  {exam.title}
                </h1>
              </div>

              <div>
                <h2 className="mb-2 text-sm font-semibold text-gray-900">
                  Description
                </h2>
                <p className="text-sm leading-7 text-gray-600">
                  {exam.description || "No description available."}
                </p>
              </div>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 font-semibold text-gray-900">Exam Details</h2>

              <dl className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-sm text-gray-500">Diploma</dt>
                  <dd className="text-right text-sm font-medium text-gray-800">
                    {exam.diploma?.title ?? "—"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-sm text-gray-500">Duration</dt>
                  <dd className="text-sm font-medium text-gray-800">
                    {exam.duration} minutes
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-sm text-gray-500">Questions</dt>
                  <dd className="text-sm font-medium text-gray-800">
                    {exam.questionsCount}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-sm text-gray-500">Immutability</dt>
                  <dd
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      exam.immutable
                        ? "bg-amber-50 text-amber-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {exam.immutable ? "Immutable" : "Mutable"}
                  </dd>
                </div>
              </dl>

              {exam.immutable && (
                <div className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                  <p>This exam is marked as immutable.</p>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 font-semibold text-gray-900">Timeline</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <CalendarDays size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Created At</p>
                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {formatDate(exam.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                    <Clock3 size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Last Updated</p>
                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {formatDate(exam.updatedAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <ExamQuestions
          questions={questions}
          isSuperAdmin={isSuperAdmin}
          onView={(questionId) => {
            router.push(`/examsList/${exam.id}/questions/${questionId}`);
          }}
          onEdit={(questionId) => {
            router.push(`/examsList/${exam.id}/questions/${questionId}/edit`);
          }}
          onAdd={() => {
            router.push(`/examsList/${exam.id}/questions/new`);
          }}
          onDelete={(questionId) => {
            const question = questions.find((item) => item.id === questionId);
            if (question) {
              setQuestionDeleteError("");
              setSelectedQuestion(question);
            }
          }}
        />
      </section>

      <ConfirmDialog
        isOpen={isDialogOpen}
        title="Delete Exam"
        description="Are you sure you want to delete this exam? This action cannot be undone."
        confirmText="Delete Exam"
        isLoading={isDeleting}
        error={error}
        onConfirm={handleDeleteExam}
        onClose={() => {
          if (!isDeleting) setIsDialogOpen(false);
        }}
      />

      <ConfirmDialog
        isOpen={!!selectedQuestion}
        title="Delete Question"
        description={`Are you sure you want to delete this question?`}
        confirmText="Delete Question"
        isLoading={isDeletingQuestion}
        error={questionDeleteError}
        onConfirm={handleDeleteQuestion}
        onClose={() => {
          if (!isDeletingQuestion) {
            setSelectedQuestion(null);
          }
        }}
      />
    </>
  );
}
