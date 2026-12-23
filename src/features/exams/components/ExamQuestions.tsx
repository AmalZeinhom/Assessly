"use client";

import { useMemo, useState } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  PlusCircle,
  ArrowDownAZ,
  ArrowUpAZ,
} from "lucide-react";
import ActionMenu, {
  type ActionMenuItem,
} from "@/components/ui/menu/ActionMenu";
import { Question } from "../types/questions.type";

interface ExamQuestionProps {
  questions: Question[];
  isSuperAdmin: boolean;
  onView: (questionId: string) => void;
  onEdit: (questionId: string) => void;
  onAdd: () => void;
  onDelete: (questionId: string) => void;
}

export default function ExamQuestions({
  questions,
  isSuperAdmin,
  onView,
  onEdit,
  onAdd,
  onDelete,
}: ExamQuestionProps) {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sortedQuestions = useMemo(() => {
    return [...questions].sort((a, b) => {
      const result = a.text.localeCompare(b.text);
      return sortOrder === "asc" ? result : -result;
    });
  }, [questions, sortOrder]);

  return (
    <section className="rounded-xl border border-gray-200 bg-white mt-5 p-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Questions ({questions.length})
        </h2>

        <button
          type="button"
          onClick={() =>
            setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
          }
          className="flex items-center gap-2 cursor-pointer rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          {sortOrder === "asc" ? (
            <ArrowDownAZ size={16} />
          ) : (
            <ArrowUpAZ size={16} />
          )}
          Sort by title
        </button>
      </div>

      {sortedQuestions.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          No questions found.
        </p>
      ) : (
        <div className="divide-y divide-gray-100">
          {sortedQuestions.map((question, index) => {
            const canManageQuestion = !question.immutable || isSuperAdmin;

            const actions: ActionMenuItem[] = [
              {
                label: "View",
                icon: Eye,
                variant: "view",
                onClick: () => onView(question.id),
              },
              {
                label: "Add",
                icon: PlusCircle,
                variant: "add",
                onClick: () => onAdd(),
              },
            ];
            if (canManageQuestion) {
              actions.push(
                {
                  label: "Edit",
                  icon: Pencil,
                  variant: "edit",
                  onClick: () => onEdit(question.id),
                },
                {
                  label: "Delete",
                  icon: Trash2,
                  variant: "delete",
                  onClick: () => onDelete(question.id),
                },
              );
            }

            return (
              <div
                key={question.id}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="text-sm text-gray-400">{index + 1}.</span>

                  <p className="truncate text-sm font-medium text-gray-800">
                    {question.text}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {question.immutable && (
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                      Immutable
                    </span>
                  )}

                  <ActionMenu items={actions} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
