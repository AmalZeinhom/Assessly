"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, X } from "lucide-react";
import ImageUpload from "@/components/ui/image/ImageUpload";
import { uploadDiplomaImage } from "../actions/uploadDiplomaImage";
import { createDiploma } from "../actions/createDiploma";
import TextInput from "@/components/ui/input/components/TextInput";
import TextArea from "@/components/ui/input/Textarea/Textarea";
import { Diploma } from "../types/diploma.types";
import { updateDiploma } from "../actions/updateDiploma";

interface DiplomaFormProps {
  mode: "create" | "edit";
  initialData?: Diploma;
}

export default function DiplomaForm({ mode, initialData }: DiplomaFormProps) {
  const router = useRouter();

  const isEdit = mode === "edit";

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );
  const [image, setImage] = useState<File | null>(null);

  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);

  const [imageError, setImageError] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setImageError("");

    if (!title.trim() || !description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!isEdit && !image) {
      setImageError("Please select a diploma image.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Keep the existing image URL when editing without a new image.
      let imageUrl = initialData?.image ?? "";

      // Upload only when the user selects a new image.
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

      const payload = {
        title,
        description,
        image: imageUrl,
      };

      if (isEdit) {
        if (!initialData) {
          setError("Diploma data is missing.");
          return;
        }

        const result = await updateDiploma(initialData.id, payload);

        if (!result.ok) {
          setError(result.message);
          return;
        }
      } else {
        const result = await createDiploma(payload);

        if (!result.ok) {
          setError(result.message);
          return;
        }
      }

      router.push("/diplomasList");
      router.refresh();
    } catch (error) {
      console.error("Diploma Form Error:", error);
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

  return (
    <section className="min-h-screen bg-gray-50 p-5">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link
          href="/diplomasList"
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Diplomas
        </Link>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            {mode === "create" ? "Add New Diploma" : "Edit Diploma"}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {mode === "create"
              ? " Add the diploma information and upload its cover image."
              : "Edit diploma information"}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <ImageUpload
            onChange={handleImageChange}
            label="Diploma Image"
            initialImage={mode === "edit" ? initialData?.image : undefined}
            error={imageError}
          />

          <TextInput
            id="title"
            label="Diploma Title"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter diploma title"
            disabled={isSubmitting}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
          />

          <TextArea
            id="description"
            label="Description"
            required
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Write a description about this diploma..."
            rows={5}
            disabled={isSubmitting}
            className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
          />

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
            <Link
              href="/diplomasList"
              aria-disabled={isSubmitting}
              className={`inline-flex min-h-11 items-center justify-center gap-2 cursor-pointer rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 ${
                isSubmitting ? "pointer-events-none opacity-50" : ""
              }`}
            >
              <X size={17} />
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-11 items-center justify-center gap-2 cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />
              {isSubmitting
                ? "Saving..."
                : mode === "create"
                  ? "Save Diploma"
                  : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
