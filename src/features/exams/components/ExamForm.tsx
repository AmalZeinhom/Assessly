"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, X } from "lucide-react";

import ImageUpload from "@/components/ui/image/ImageUpload";
import TextInput from "@/components/ui/input/components/TextInput";
import TextArea from "@/components/ui/input/Textarea/Textarea";
import type { Diploma } from "@/features/diplomas/types/diploma.types";
import { uploadDiplomaImage } from "@/features/diplomas/actions/uploadDiplomaImage";
import { createExam } from "../actions/createExam";
import { updateExam } from "../actions/updateExam";
import type { Exam } from "../types/exams.type";
import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";
import ExamQuestions from "./ExamQuestions";
import { Question } from "../types/questions.type";
import { deleteQuestion } from "../actions/deleteQuestion";

interface ExamFormProps {
  mode: "create" | "edit";
  diplomas: Diploma[];
  initialData?: Exam;
  exam?: Exam;
  questions: Question[];
  isSuperAdmin: boolean;
}

export default function ExamForm({
  mode,
  diplomas,
  initialData,
  exam,
  questions,
  isSuperAdmin,
}: ExamFormProps) {
  const router = useRouter();
  const isEdit = mode === "edit";
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );
  const [duration, setDuration] = useState(
    initialData ? String(initialData.duration) : "",
  );
  const [diplomaId, setDiplomaId] = useState(
    initialData?.diplomaId ?? diplomas[0]?.id ?? "",
  );
  const [image, setImage] = useState<File | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(
    null,
  );
  const [isDeletingQuestion, setIsDeletingQuestion] = useState(false);
  const [questionDeleteError, setQuestionDeleteError] = useState("");

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setImageError("");

    const durationInMinutes = Number(duration);
    if (
      !title.trim() ||
      !description.trim() ||
      !diplomaId ||
      !Number.isInteger(durationInMinutes) ||
      durationInMinutes <= 0
    ) {
      setError("Please complete all required fields with valid values.");
      return;
    }

    if (!isEdit && !image) {
      setImageError("Please select an exam image.");
      return;
    }

    setIsSubmitting(true);

    try {
      let imageUrl = initialData?.image ?? "";

      if (image) {
        imageUrl = uploadedImageUrl ?? "";

        if (!imageUrl) {
          const uploadResult = await uploadDiplomaImage(image);

          if (!uploadResult.ok) {
            setError(uploadResult.message);
            return;
          }

          imageUrl = uploadResult.url;
          setUploadedImageUrl(imageUrl);
        }
      }

      if (!imageUrl) {
        setImageError("Please select an exam image.");
        return;
      }

      const payload = {
        title,
        description,
        image: imageUrl,
        duration: durationInMinutes,
        diplomaId,
      };

      if (isEdit) {
        if (!initialData) {
          setError("Exam data is missing.");
          return;
        }

        const result = await updateExam(initialData.id, payload);

        if (!result.ok) {
          setError(result.message);
          return;
        }
      } else {
        const result = await createExam(payload);

        if (!result.ok) {
          setError(result.message);
          return;
        }
      }

      router.push("/examsList");
      router.refresh();
    } catch (submitError) {
      console.error("Exam Form Error:", submitError);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleImageChange(file: File | null) {
    setImage(file);
    setUploadedImageUrl(null);
    setImageError("");
    setError("");
  }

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
      <section className="min-h-screen bg-gray-50 p-5">
        <div className="mx-auto max-w-4xl space-y-6">
          <Link
            href="/examsList"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Exams
          </Link>

          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              {isEdit ? "Edit Exam" : "Add New Exam"}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {isEdit
                ? "Edit exam information."
                : "Add the exam information and upload its cover image."}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <ImageUpload
              onChange={handleImageChange}
              label="Exam Image"
              initialImage={initialData?.image}
              error={imageError}
            />

            <TextInput
              id="title"
              label="Exam Title"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter exam title"
              disabled={isSubmitting}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
            />

            <TextArea
              id="description"
              label="Description"
              required
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Write a description about this exam..."
              rows={5}
              disabled={isSubmitting}
              className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
            />

            <TextInput
              id="duration"
              label="Duration (minutes)"
              type="number"
              min={1}
              step={1}
              required
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
              placeholder="Enter duration in minutes"
              disabled={isSubmitting}
            />

            <div className="space-y-2">
              <label
                htmlFor="diplomaId"
                className="block text-sm font-medium text-gray-700"
              >
                Diploma
              </label>
              <select
                id="diplomaId"
                required
                value={diplomaId}
                onChange={(event) => setDiplomaId(event.target.value)}
                disabled={isSubmitting}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
              >
                <option value="" disabled>
                  Select a diploma
                </option>
                {initialData &&
                  !diplomas.some(
                    (diploma) => diploma.id === initialData.diplomaId,
                  ) && (
                    <option value={initialData.diplomaId}>
                      {initialData.diploma?.title ?? "Current diploma"}
                    </option>
                  )}
                {diplomas.map((diploma) => (
                  <option key={diploma.id} value={diploma.id}>
                    {diploma.title}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
              <Link
                href="/examsList"
                aria-disabled={isSubmitting}
                className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 ${
                  isSubmitting ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <X size={17} />
                Cancel
              </Link>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {isSubmitting
                  ? "Saving..."
                  : isEdit
                    ? "Save Changes"
                    : "Save Exam"}
              </button>
            </div>
          </form>
        </div>

        <div className="mx-auto max-w-4xl">
          <ExamQuestions
            questions={questions}
            isSuperAdmin={isSuperAdmin}
            onView={(questionId) => {
              router.push(`/examsList/${exam?.id}/questions/${questionId}`);
            }}
            onEdit={(questionId) => {
              router.push(`/examsList/${exam?.id}/questions/${questionId}/edit`);
            }}
            onAdd={() => {
              router.push(`/examsList/${exam?.id}/questions/new`);
            }}
            onDelete={(questionId) => {
              const question = questions.find((item) => item.id === questionId);
              if (question) {
                setQuestionDeleteError("");
                setSelectedQuestion(question);
              }
            }}
          />
        </div>
      </section>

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
