"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Save, X } from "lucide-react";
import ImageUpload from "@/components/ui/image/ImageUpload";
import { uploadDiplomaImage } from "../actions/uploadDiplomaImage";
import { createDiploma } from "../actions/createDiploma";
import TextInput from "@/components/ui/input/components/TextInput";
import TextArea from "@/components/ui/input/Textarea/Textarea";

export default function AddDiplomaForm() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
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

    if (!image) {
      setImageError("Please select a diploma image.");
      return;
    }

    setIsSubmitting(true);

    try {
      let imageUrl = uploadedImageUrl;

      // Step 1: Upload image if it hasn't been uploaded yet.
      if (!imageUrl) {
        const uploadResult = await uploadDiplomaImage(image);

        if (!uploadResult.ok) {
          setError(uploadResult.message);
          return;
        }

        imageUrl = uploadResult.url;
        setUploadedImageUrl(imageUrl);
      }

      // Step 2: Create diploma using the uploaded image URL.
      const createResult = await createDiploma({
        title,
        description,
        image: imageUrl,
      });

      if (!createResult.ok) {
        setError(createResult.message);
        return;
      }

      router.push("/diplomasList");
      router.refresh();
    } catch {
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
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Add New Diploma
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Add the diploma information and upload its cover image.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <ImageUpload
            value={image}
            onChange={handleImageChange}
            label="Diploma Image"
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

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
            <Link
              href="/diplomasList"
              aria-disabled={isSubmitting}
              className={`inline-flex items-center gap-2 cursor-pointer rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 ${
                isSubmitting ? "pointer-events-none opacity-50" : ""
              }`}
            >
              <X size={17} />
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />
              {isSubmitting ? "Saving..." : "Save Diploma"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
