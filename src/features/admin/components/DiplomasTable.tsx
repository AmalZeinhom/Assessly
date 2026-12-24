"use client";

import { Diploma } from "@/features/diplomas/types/diploma.types";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import DiplomaActions from "./DiplomasAction";

interface DiplomasTableProps {
  diplomas: Diploma[];
  sortBy?: string;
  sortOrder?: string;
  search: string;
  immutable?: string;
}

export default function DiplomasTable({
  diplomas,
  sortBy,
  sortOrder,
  search,
  immutable,
}: DiplomasTableProps) {
  const nextSortOrder =
    sortBy === "title" && sortOrder === "asc" ? "desc" : "asc";

  const sortParams = new URLSearchParams();

  sortParams.set("page", "1");
  sortParams.set("sortBy", "title");
  sortParams.set("sortOrder", nextSortOrder);

  if (search) sortParams.set("search", search);
  if (immutable) sortParams.set("immutable", immutable);

  const sortUrl = `/diplomasList?${sortParams.toString()}`;

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white font-mono">
      <table className="w-full min-w-[640px] table-fixed border-collapse">
        <thead className="bg-blue-600 text-left text-sm text-white">
          <tr>
            <th className="w-24 px-4 py-3 font-medium">Image</th>

            <th className="w-56 px-4 py-3 font-medium">
              <Link href={sortUrl} className="inline-flex items-center gap-2">
                Title
                <span aria-hidden="true">
                  {sortBy === "title" ? (
                    sortOrder === "asc" ? (
                      <ArrowUp size={14} />
                    ) : (
                      <ArrowDown size={14} />
                    )
                  ) : (
                    <ArrowUpDown size={14} />
                  )}
                </span>
              </Link>
            </th>

            <th className="px-4 py-3 font-medium">Description</th>

            <th className="flex justify-end px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {diplomas.length > 0 ? (
            diplomas.map((diploma) => (
              <tr
                key={diploma.id}
                className="transition-colors hover:bg-gray-50"
              >
                <td className="px-4 py-2">
                  <div className="relative h-14 w-14 overflow-hidden rounded-sm bg-gray-100">
                    {diploma.image ? (
                      <Image
                        src={diploma.image}
                        alt={diploma.title}
                        fill
                        sizes="70px"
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
                  <p className="line-clamp-2 text-sm font-medium text-gray-800">
                    {diploma.title}
                  </p>
                </td>

                <td className="px-4 py-3">
                  <p
                    title={diploma.description}
                    className="line-clamp-3 text-xs leading-5 text-gray-500"
                  >
                    {diploma.description}
                  </p>
                </td>

                <td className="px-4 py-3 text-center flex justify-end">
                  <DiplomaActions diplomaId={diploma.id}   />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="px-4 py-12 text-center">
                <p className="text-sm font-medium text-gray-700">
                  No diplomas found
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
