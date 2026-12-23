"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ListPlus,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";

import {
  createQuestion,
  createQuestionsBulk,
  updateQuestion,
} from "../actions/createQuestion";
import type {
  CreateAnswerInput,
  CreateQuestionInput,
} from "../types/createQuestion.types";
import type { QuestionDetails } from "../types/questionId.types";

interface DraftAnswer extends CreateAnswerInput {
  id: string;
}

interface QuestionDraft {
  id: string;
  text: string;
  answers: DraftAnswer[];
  isAnswerEditorOpen: boolean;
  pendingAnswerText: string;
  answerError: string;
}

type CreateQuestionFormProps =
  | {
      mode?: "create";
      examId: string;
      examTitle: string;
    }
  | {
      mode: "edit";
      examId: string;
      examTitle: string;
      questionId: string;
      initialQuestion: QuestionDetails;
    };

interface QuestionAnswersProps {
  draft: QuestionDraft;
  questionNumber: number;
  isBulk: boolean;
  isEditing: boolean;
  isSubmitting: boolean;
  onStartAddingAnswer: (questionId: string) => void;
  onCancelAddingAnswer: (questionId: string) => void;
  onPendingAnswerChange: (questionId: string, text: string) => void;
  onAddAnswer: (questionId: string) => void;
  onRemoveAnswer: (questionId: string, answerId: string) => void;
  onAnswerTextChange: (
    questionId: string,
    answerId: string,
    text: string,
  ) => void;
  onMarkCorrect: (questionId: string, answerId: string) => void;
}

const MAX_ANSWERS = 4;

function createQuestionDraft(id: string): QuestionDraft {
  return {
    id,
    text: "",
    answers: [],
    isAnswerEditorOpen: false,
    pendingAnswerText: "",
    answerError: "",
  };
}

function QuestionAnswers({
  draft,
  questionNumber,
  isBulk,
  isEditing,
  isSubmitting,
  onStartAddingAnswer,
  onCancelAddingAnswer,
  onPendingAnswerChange,
  onAddAnswer,
  onRemoveAnswer,
  onAnswerTextChange,
  onMarkCorrect,
}: QuestionAnswersProps) {
  return (
    <section className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <h2 className="bg-blue-600 px-3 py-2 text-sm font-semibold text-white">
        {isBulk ? `Question ${questionNumber} Answers` : "Question Answers"}
      </h2>

      <div className="flex items-center justify-between bg-gray-200 px-3 py-2 text-xs font-medium text-gray-700">
        <span>Body</span>
        <button
          type="button"
          disabled={
            isSubmitting ||
            draft.isAnswerEditorOpen ||
            draft.answers.length >= MAX_ANSWERS
          }
          onClick={() => onStartAddingAnswer(draft.id)}
          className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-1.5 text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={14} />
          Add Answer
        </button>
      </div>

      {draft.answers.length === 0 ? (
        <p className="px-3 py-4 text-sm text-gray-500">
          No answers added yet.
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {draft.answers.map((answer, index) => (
            <li
              key={answer.id}
              className="grid grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2"
            >
              <button
                type="button"
                aria-label={`Remove answer ${answer.text}`}
                disabled={isSubmitting}
                onClick={() => onRemoveAnswer(draft.id, answer.id)}
                className="inline-flex size-6 items-center justify-center rounded text-red-500 transition hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 size={15} />
              </button>

              {isEditing ? (
                <input
                  aria-label={`Answer ${index + 1} for question ${questionNumber}`}
                  value={answer.text}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    onAnswerTextChange(
                      draft.id,
                      answer.id,
                      event.target.value,
                    )
                  }
                  className="min-w-0 rounded border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
                />
              ) : (
                <span className="min-w-0 break-words text-sm text-gray-700">
                  {answer.text}
                </span>
              )}

              {answer.isCorrect ? (
                <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-emerald-600">
                  <Check size={13} />
                  Correct Answer
                </span>
              ) : (
                <button
                  type="button"
                  aria-pressed={false}
                  disabled={isSubmitting}
                  onClick={() => onMarkCorrect(draft.id, answer.id)}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded bg-gray-100 px-2 py-1 text-xs text-gray-700 transition hover:bg-gray-200 disabled:opacity-50"
                >
                  <Check size={13} />
                  Mark Correct
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {draft.isAnswerEditorOpen && (
        <div className="border-t border-emerald-200 bg-emerald-50/60 p-2">
          <div className="grid grid-cols-[24px_minmax(0,1fr)_auto] items-start gap-2">
            <button
              type="button"
              aria-label="Cancel adding answer"
              disabled={isSubmitting}
              onClick={() => onCancelAddingAnswer(draft.id)}
              className="mt-1 inline-flex size-6 items-center justify-center rounded-full border border-gray-300 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50"
            >
              <X size={14} />
            </button>

            <div>
              <input
                aria-label={`New answer for question ${questionNumber}`}
                autoFocus
                disabled={isSubmitting}
                value={draft.pendingAnswerText}
                onChange={(event) =>
                  onPendingAnswerChange(draft.id, event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    onAddAnswer(draft.id);
                  }
                }}
                placeholder="Enter answer body"
                className="w-full rounded border border-emerald-300 bg-white px-3 py-2 text-sm outline-none placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-gray-100"
              />
              {draft.answerError && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {draft.answerError}
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onAddAnswer(draft.id)}
              className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={15} />
              Add
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default function CreateQuestionForm(props: CreateQuestionFormProps) {
  const { examId, examTitle } = props;
  const isEditing = props.mode === "edit";
  const initialQuestion = isEditing ? props.initialQuestion : undefined;
  const router = useRouter();
  const nextDraftId = useRef(initialQuestion?.answers.length ?? 1);
  const [questions, setQuestions] = useState<QuestionDraft[]>(() => [
    initialQuestion
      ? {
          ...createQuestionDraft("question-0"),
          text: initialQuestion.text,
          answers: initialQuestion.answers.map((answer, index) => ({
            id: `answer-${index}`,
            text: answer.text,
            isCorrect: answer.isCorrect,
          })),
        }
      : createQuestionDraft("question-0"),
  ]);
  const [entryMode, setEntryMode] = useState<"single" | "bulk">("single");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateDraft(
    questionId: string,
    update: (draft: QuestionDraft) => QuestionDraft,
  ) {
    setQuestions((current) =>
      current.map((draft) =>
        draft.id === questionId ? update(draft) : draft,
      ),
    );
    setError("");
  }

  function addQuestion() {
    const id = `question-${nextDraftId.current++}`;
    setQuestions((current) => [...current, createQuestionDraft(id)]);
    setError("");
  }

  function removeQuestion(questionId: string) {
    setQuestions((current) =>
      current.length > 1
        ? current.filter((draft) => draft.id !== questionId)
        : current,
    );
    setError("");
  }

  function addAnswer(questionId: string) {
    const draft = questions.find((item) => item.id === questionId);
    if (!draft || draft.answers.length >= MAX_ANSWERS) return;

    const text = draft.pendingAnswerText.trim();
    if (!text) {
      updateDraft(questionId, (current) => ({
        ...current,
        answerError: "Enter an answer before adding it.",
      }));
      return;
    }

    const id = `answer-${nextDraftId.current++}`;
    updateDraft(questionId, (current) => ({
      ...current,
      answers: [
        ...current.answers,
        {
          id,
          text,
          isCorrect: current.answers.length === 0,
        },
      ],
      isAnswerEditorOpen: false,
      pendingAnswerText: "",
      answerError: "",
    }));
  }

  function removeAnswer(questionId: string, answerId: string) {
    updateDraft(questionId, (draft) => {
      const removedAnswer = draft.answers.find(
        (answer) => answer.id === answerId,
      );
      const answers = draft.answers.filter(
        (answer) => answer.id !== answerId,
      );

      if (removedAnswer?.isCorrect && answers.length > 0) {
        answers[0] = { ...answers[0], isCorrect: true };
      }

      return { ...draft, answers };
    });
  }

  function markCorrect(questionId: string, answerId: string) {
    updateDraft(questionId, (draft) => ({
      ...draft,
      answers: draft.answers.map((answer) => ({
        ...answer,
        isCorrect: answer.id === answerId,
      })),
    }));
  }

  function changeAnswerText(
    questionId: string,
    answerId: string,
    text: string,
  ) {
    updateDraft(questionId, (draft) => ({
      ...draft,
      answers: draft.answers.map((answer) =>
        answer.id === answerId ? { ...answer, text } : answer,
      ),
    }));
  }

  function validateDrafts(): string | null {
    if (!questions.length) return "Add at least one question.";

    for (const [index, question] of questions.entries()) {
      const questionNumber = index + 1;
      if (!question.text.trim()) {
        return `Enter the headline for question ${questionNumber}.`;
      }

      if (question.isAnswerEditorOpen) {
        return `Add or cancel the pending answer for question ${questionNumber}.`;
      }

      const minimumAnswers = entryMode === "bulk" ? 2 : 1;
      if (question.answers.length < minimumAnswers) {
        return entryMode === "bulk"
          ? `Question ${questionNumber} needs at least two answers.`
          : "Add at least one answer.";
      }

      if (question.answers.length > MAX_ANSWERS) {
        return `Question ${questionNumber} cannot have more than four answers.`;
      }

      if (question.answers.some((answer) => !answer.text.trim())) {
        return `Complete every answer for question ${questionNumber}.`;
      }

      if (question.answers.filter((answer) => answer.isCorrect).length !== 1) {
        return `Choose exactly one correct answer for question ${questionNumber}.`;
      }
    }

    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const validationError = validateDrafts();
    if (validationError) {
      setError(validationError);
      return;
    }

    const payload: CreateQuestionInput[] = questions.map((question) => ({
      text: question.text.trim(),
      answers: question.answers.map(({ text, isCorrect }) => ({
        text: text.trim(),
        isCorrect,
      })),
    }));

    setIsSubmitting(true);
    try {
      const result =
        props.mode === "edit"
          ? await updateQuestion(props.questionId, payload[0])
          : entryMode === "single"
            ? await createQuestion(examId, payload[0])
            : await createQuestionsBulk(examId, { questions: payload });

      if (!result.ok) {
        setError(result.message);
        return;
      }

      router.push(`/examsList/${examId}`);
      router.refresh();
    } catch (submitError) {
      console.error("Create Question Form Error:", submitError);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const submitLabel = isSubmitting
    ? "Saving..."
    : isEditing
      ? "Save Changes"
      : entryMode === "bulk"
        ? "Save Questions"
        : "Save";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="min-h-[calc(100vh-5rem)] bg-gray-100 px-5 py-4 font-mono"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          {!isEditing && (
            <button
              type="button"
              disabled={
                isSubmitting ||
                (entryMode === "bulk" && questions.length > 1)
              }
              title={
                entryMode === "bulk" && questions.length > 1
                  ? "Remove extra questions before switching to single mode."
                  : undefined
              }
              onClick={() => {
                setEntryMode((current) =>
                  current === "single" ? "bulk" : "single",
                );
                setError("");
              }}
              className={`inline-flex items-center gap-2 rounded px-3 py-2 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                entryMode === "bulk"
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              <ListPlus size={15} />
              {entryMode === "single"
                ? "Bulk Add Mode"
                : "Single Question Mode"}
            </button>
          )}

          <div className="flex items-center gap-2">
            <Link
              href={`/examsList/${examId}`}
              aria-disabled={isSubmitting}
              className={`inline-flex items-center gap-2 rounded bg-gray-200 px-4 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-300 ${
                isSubmitting ? "pointer-events-none opacity-50" : ""
              }`}
            >
              <X size={15} />
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded bg-emerald-500 px-4 py-2 text-xs font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={15} />
              {submitLabel}
            </button>
          </div>
        </div>

        <section className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <h1 className="bg-blue-600 px-3 py-2 text-sm font-semibold text-white">
            Question Information
          </h1>

          <div className="space-y-5 p-4">
            <div className="space-y-1.5">
              <label
                htmlFor="question-exam"
                className="block text-xs font-medium text-gray-700"
              >
                Exam
              </label>
              <input
                id="question-exam"
                value={examTitle}
                readOnly
                className="w-full rounded border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-600 outline-none"
              />
            </div>

            {questions.map((question, index) => (
              <div
                key={question.id}
                className={
                  entryMode === "bulk"
                    ? "space-y-3 rounded-lg border border-gray-200 p-4"
                    : "space-y-1.5"
                }
              >
                {entryMode === "bulk" && (
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-gray-800">
                      Question {index + 1}
                    </h2>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove question ${index + 1}`}
                        disabled={isSubmitting}
                        onClick={() => removeQuestion(question.id)}
                        className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    )}
                  </div>
                )}

                <label
                  htmlFor={`${question.id}-headline`}
                  className="block text-xs font-medium text-gray-700"
                >
                  Question Headline
                </label>
                <input
                  id={`${question.id}-headline`}
                  value={question.text}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateDraft(question.id, (draft) => ({
                      ...draft,
                      text: event.target.value,
                    }))
                  }
                  placeholder="Enter question headline"
                  className="w-full rounded border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 disabled:bg-gray-100"
                />
              </div>
            ))}

            {entryMode === "bulk" && (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={addQuestion}
                className="inline-flex items-center gap-2 rounded bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
              >
                <Plus size={15} />
                Add Question
              </button>
            )}
          </div>
        </section>

        <div className="mt-5 space-y-5">
          {questions.map((question, index) => (
            <QuestionAnswers
              key={question.id}
              draft={question}
              questionNumber={index + 1}
              isBulk={entryMode === "bulk"}
              isEditing={isEditing}
              isSubmitting={isSubmitting}
              onStartAddingAnswer={(questionId) =>
                updateDraft(questionId, (draft) => ({
                  ...draft,
                  isAnswerEditorOpen: true,
                  answerError: "",
                }))
              }
              onCancelAddingAnswer={(questionId) =>
                updateDraft(questionId, (draft) => ({
                  ...draft,
                  isAnswerEditorOpen: false,
                  pendingAnswerText: "",
                  answerError: "",
                }))
              }
              onPendingAnswerChange={(questionId, text) =>
                updateDraft(questionId, (draft) => ({
                  ...draft,
                  pendingAnswerText: text,
                  answerError: "",
                }))
              }
              onAddAnswer={addAnswer}
              onRemoveAnswer={removeAnswer}
              onAnswerTextChange={changeAnswerText}
              onMarkCorrect={markCorrect}
            />
          ))}
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
