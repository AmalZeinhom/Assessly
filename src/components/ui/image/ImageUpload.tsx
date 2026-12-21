"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ImagePlus, Upload, X } from "lucide-react";
import Image from "next/image";

interface ImageUploadProps {
  onChange: (file: File | null) => void;
  label?: string;
  error?: string;
  initialImage?: string;
}

export default function ImageUpload({
  onChange,
  label = "Upload Image",
  error,
  initialImage,
}: ImageUploadProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const previewRef = useRef<string | null>(null);
  const [isInitialImageRemoved, setIsInitialImageRemoved] = useState(false);

  const imagePreview =
    preview ?? (!isInitialImageRemoved ? initialImage : null);

    console.log("ImageUpload debug:", {
      initialImage,
      preview,
      isInitialImageRemoved,
      imagePreview,
    });

  function handleFileChange(file: File | null) {
    if (previewRef.current) {
      URL.revokeObjectURL(previewRef.current);
      previewRef.current = null;
    }

    if (file) {
      const url = URL.createObjectURL(file);
      previewRef.current = url;
      setPreview(url);
      setIsInitialImageRemoved(false);
    } else {
      setPreview(null);
      setIsInitialImageRemoved(true);
    }

    onChange(file);
  }

  function handleRemove() {
    handleFileChange(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  useEffect(() => {
    return () => {
      if (previewRef.current) {
        URL.revokeObjectURL(previewRef.current);
      }
    };
  }, []);

  return (
    <div className="space-y-2">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0] ?? null;
          handleFileChange(file);
        }}
      />

      {imagePreview ? (
        <div className="relative h-64 w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
          <Image
            src={imagePreview}
            alt="Diploma cover preview"
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain"
          />

          <button
            type="button"
            onClick={handleRemove}
            aria-label="Remove selected image"
            className="absolute right-3 top-3 rounded-full bg-white p-2 shadow hover:bg-gray-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center transition hover:border-blue-500 hover:bg-blue-50/40"
        >
          <ImagePlus size={36} className="mb-3 text-gray-400" />

          <p className="text-sm font-medium text-gray-700">
            Drag and drop an image here
          </p>

          <p className="my-2 text-sm text-gray-500">or browse files</p>

          <span className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white">
            <Upload size={16} />
            Choose Image
          </span>
        </label>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
