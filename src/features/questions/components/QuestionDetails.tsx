"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink, Pencil, Trash2 } from "lucide-react";

import type { QuestionDetails as QuestionDetailsType } from "../types/questionId.types";
import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";
import { deleteQuestion } from "@/features/exams/actions/deleteQuestion";
import { Exam } from "@/features/exams/types/exams.type";

interface QuestionDetailsProps {
  question: QuestionDetailsType;
  isSuperAdmin: boolean;
  exam: Exam;
}

export default function QuestionDetails({
  question,
  isSuperAdmin,
  exam,
}: QuestionDetailsProps) {
  const router = useRouter();

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const canManageQuestion = !question.immutable || isSuperAdmin;

  const handleDelete = async () => {
    setIsDeleting(true);
    setDeleteError("");

    try {
      const result = await deleteQuestion(question.id);

      if (!result.ok) {
        setDeleteError(result.message);
        return;
      }

      router.push(`/examsList/${question.examId}`);
      router.refresh();
    } catch {
      setDeleteError("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">
            <Link
              href={`/examsList/${question.examId}`}
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
            >
              <ArrowLeft size={16} />
              Back to Exam
            </Link>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Question Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Basic information about this question.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <p className="mb-2 text-sm font-medium text-gray-500">
                Question Title
              </p>

              <p className="rounded-lg bg-gray-50 p-4 text-base leading-7 text-gray-900">
                {question.text}
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-gray-500">
                Related Exam
              </p>

              <Link
                href={`/examsList/${exam.id}`}
                className="group inline-flex items-center gap-2 font-medium text-blue-600 transition hover:text-blue-800"
              >
                {exam.title}
                <ExternalLink size={16} />
              </Link>

              <p className="mt-2 text-xs text-gray-500">
                {exam.questionsCount} Questions
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="mb-2 text-sm font-medium text-gray-500">
                Question Status
              </p>

              <span
                className={`inline-flex rounded-md px-3 py-1.5 text-sm font-medium ${
                  question.immutable
                    ? "bg-amber-50 text-amber-700"
                    : "bg-green-50 text-green-700"
                }`}
              >
                {question.immutable ? "Immutable" : "Mutable"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          {canManageQuestion && (
            <>
              <button
                type="button"
                onClick={() => setIsDeleteDialogOpen(true)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-red-200 px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete Question
              </button>

              <Link
                href={`/examsList/${question.examId}/questions/${question.id}/edit`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                <Pencil size={16} />
                Edit Question
              </Link>
            </>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Question"
        description="Are you sure you want to delete this question? This action cannot be undone."
        confirmText="Delete Question"
        isLoading={isDeleting}
        error={deleteError}
        onConfirm={handleDelete}
        onClose={() => {
          if (!isDeleting) {
            setIsDeleteDialogOpen(false);
            setDeleteError("");
          }
        }}
      />
    </section>
  );
}
