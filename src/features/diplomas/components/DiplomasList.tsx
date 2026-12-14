"use client";

import { useState } from "react";
import DiplomaCard from "./DiplomaCard";
import type { Diploma, PaginationMetadata } from "../types/diploma.types";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

interface DiplomasListProps {
  initialDiplomas: Diploma[];
  initialMetadata: PaginationMetadata;
}

export default function DiplomasList({
  initialDiplomas,
  initialMetadata,
}: DiplomasListProps) {
  const [diplomas, setDiplomas] = useState(initialDiplomas);
  const [metadata, setMetadata] = useState(initialMetadata);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasMore = metadata.page < metadata.totalPages;

  async function handleLoadMore() {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    setError(null);

    try {
      const nextPage = metadata.page + 1;

      const response = await fetch(`/api/diplomas?page=${nextPage}&limit=6`);

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Failed to load diplomas.");
      }

      setDiplomas((previous) => [...previous, ...result.data]);

      setMetadata(result.metadata);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="px-3">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {diplomas.map((diploma) => (
          <Link href={`/diplomas/${diploma.id}/exams`} key={diploma.id}>
            <DiplomaCard
              key={diploma.id}
              title={diploma.title}
              description={diploma.description}
              thumbnail={diploma.image}
            />
          </Link>
        ))}
      </div>

      {hasMore && (
        <div className="flex flex-col items-center gap-2 py-8">
          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="button"
            onClick={handleLoadMore}
            disabled={isLoading}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? "Loading..." : "Scroll to view more"}
            <ChevronDown className={isLoading ? "hidden" : "size-4"} />
          </button>
        </div>
      )}
    </div>
  );
}
