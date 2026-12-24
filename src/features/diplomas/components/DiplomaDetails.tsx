"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  PencilLine,
  ShieldCheck,
  Trash,
} from "lucide-react";

import type { Diploma } from "@/features/diplomas/types/diploma.types";
import type { UserRole } from "@/features/dashboard/types/user.types";
import Button from "@/components/ui/button/Button";
import { useState } from "react";
import { deleteDiploma } from "@/features/admin/actions/deleteDiploma";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";

interface DiplomaDetailsProps {
  diploma: Diploma;
  userRole: UserRole;
  diplomaId: string;
}

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

export default function DiplomaDetails({
  diploma,
  diplomaId,
  userRole,
}: DiplomaDetailsProps) {
  const isSuperAdmin = userRole === "SUPER_ADMIN";

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    setError("");

    try {
      const result = await deleteDiploma(diplomaId);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setIsDialogOpen(false);
      router.refresh();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <section className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
          <Link
            href="/diplomasList"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Diplomas
          </Link>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              href={`/diplomasList/${diploma.id}/edit`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:w-auto"
            >
              <PencilLine size={16} />
              Edit Diploma
            </Link>

            <Button
              variant="distructive"
              onClick={() => (setError(""), setIsDialogOpen(true))}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-600"
            >
              <Trash size={16} />
              Delete
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)]">
          <article className="overflow-hidden rounded-xl border border-gray-200    shadow-sm">
            <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
              <Image
                src={diploma.image}
                alt={diploma.title}
                fill
                sizes="(max-width: 1280px) 100vw, 65vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-5 p-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Diploma
                </span>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {diploma.title}
                </h2>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-gray-900">
                  Description
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                  {diploma.description || "No description available."}
                </p>
              </div>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-5 font-semibold text-gray-900">
                Diploma Status
              </h3>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-500">Immutability</span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    diploma.immutable
                      ? "bg-amber-50 text-amber-700"
                      : "bg-green-50 text-green-700"
                  }`}
                >
                  {diploma.immutable ? "Immutable" : "Mutable"}
                </span>
              </div>

              {diploma.immutable && (
                <div className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                  <p>
                    This diploma is marked as immutable.
                    {isSuperAdmin
                      ? " You have permission to manage this setting."
                      : " Only a Super Admin can change this setting."}
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-5 font-semibold text-gray-900">Timeline</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <CalendarDays size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Created At</p>
                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {formatDate(diploma.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                    <Clock3 size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Last Updated</p>
                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {formatDate(diploma.updatedAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <ConfirmDialog
        isOpen={isDialogOpen}
        title="Delete Diploma"
        description="Are you sure you want to delete this diploma? This action cannot be undone."
        confirmText="Delete Diploma"
        isLoading={isDeleting}
        error={error}
        onConfirm={handleDelete}
        onClose={() => setIsDialogOpen(false)}
      />
    </>
  );
}
