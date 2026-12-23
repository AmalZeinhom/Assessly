"use client";

import Image from "next/image";
import Link from "next/link";
import { ExamSortBy, SortOrder, Exam } from "@/features/exams/types/exams.type";
import ExamActions from "./ExamActions";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";

interface ExamsTableProps {
  exams: Exam[];
  sortBy?: ExamSortBy;
  sortOrder?: SortOrder;
  search: string;
  immutable: string;
  diplomaId?: string;
}

export default function ExamsTable({
  exams,
  sortBy,
  sortOrder,
  search,
  immutable,
  diplomaId,
}: ExamsTableProps) {
  const getSortUrl = (field: ExamSortBy) => {
    const nextOrder = sortBy === field && sortOrder === "asc" ? "desc" : "asc";

    const params = new URLSearchParams();

    params.set("page", "1");
    params.set("sortBy", field);
    params.set("sortOrder", nextOrder);

    if (search) params.set("search", search);
    if (immutable) params.set("immutable", immutable);
    if (diplomaId) params.set("diplomaId", diplomaId);

    return `/examsList?${params.toString()}`;
  };

  const renderSortIcon = (field: ExamSortBy) => {
    if (sortBy !== field) {
      return <ArrowUpDown size={14} />;
    }

    return sortOrder === "asc" ? (
      <ArrowUp size={14} />
    ) : (
      <ArrowDown size={14} />
    );
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white font-mono h-vh">
      <table className="w-full min-w-212.5 table-fixed border-collapse">
        <thead className="bg-blue-600 text-left text-sm text-white">
          <tr>
            <th className="w-20 px-4 py-3 font-medium">Image</th>

            <th className="w-64 px-4 py-3 font-medium">
              <Link
                href={getSortUrl("title")}
                className="inline-flex items-center gap-2"
              >
                Title
                {renderSortIcon("title")}
              </Link>
            </th>

            <th className="w-52 px-4 py-3 font-medium">Diploma</th>

            <th className="w-40 px-4 py-3 font-medium">
              <Link
                href={getSortUrl("questions")}
                className="inline-flex items-center gap-2"
              >
                No. of Questions
                {renderSortIcon("questions")}
              </Link>
            </th>

            <th className="w-36 px-4 py-3 font-medium">
              <Link
                href={getSortUrl("createdAt")}
                className="inline-flex items-center gap-2"
              >
                Newest
                {renderSortIcon("createdAt")}
              </Link>
            </th>

            <th className="w-16 px-4 py-3 text-center font-medium">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {exams.length > 0 ? (
            exams.map((exam) => (
              <tr key={exam.id} className="transition-colors hover:bg-gray-50">
                <td className="px-4 py-2">
                  <div className="relative h-14 w-14 overflow-hidden rounded-sm bg-gray-100">
                    {exam.image ? (
                      <Image
                        src={exam.image}
                        alt={exam.title}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-gray-400">
                        No image
                      </div>
                    )}
                  </div>
                </td>

                <td className="px-3 py-3">
                  <Link
                    href={`/examsList/${exam.id}`}
                    className="line-clamp-2 text-sm font-medium text-gray-800 hover:text-blue-600"
                    title={exam.title}
                  >
                    {exam.title}
                  </Link>
                </td>

                <td className="px-4 py-3">
                  <p
                    title={exam.diploma?.title ?? "No diploma"}
                    className="line-clamp-2 text-xs text-gray-500"
                  >
                    {exam.diploma?.title ?? "—"}
                  </p>
                </td>

                <td className="px-4 py-3 text-sm text-gray-700">
                  {exam.questionsCount}
                </td>

                <td className="px-4 py-3 text-xs text-gray-500">
                  {new Date(exam.createdAt).toLocaleDateString("en-GB")}
                </td>

                <td className="px-4 py-3 text-center">
                  <ExamActions examId={exam.id} />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-4 py-12 text-center">
                <p className="text-sm font-medium text-gray-700">
                  No exams found
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Try changing your search or filters.
                </p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
