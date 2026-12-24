"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Copy, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";
import AuditLogBadge from "@/features/auditLogs/components/AuditLogBadge";
import { deleteAuditLog } from "@/features/auditLogs/actions/deleteAuditLog";

import type {
  AuditLog,
  AuditLogChange,
} from "@/features/auditLogs/types/auditLog.types";

interface AuditLogDetailsProps {
  auditLog: AuditLog;
  isSuperAdmin: boolean;
  title: string;
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="min-w-0 border-b border-gray-100 py-4 last:border-0">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <div className="mt-1 wrap-break-word text-sm font-medium text-gray-800">
        {value}
      </div>
    </div>
  );
}

function formatValue(value: unknown): string {
  if (value === null) return "null";

  if (value === undefined) return "N/A";

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
}

function UpdatedField({
  field,
  change,
}: {
  field: string;
  change: AuditLogChange;
}) {
  return (
    <div className="rounded-md border border-gray-200 p-3">
      <p className="mb-3 text-sm font-semibold capitalize text-gray-800">
        {field.replaceAll("_", " ")}
      </p>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-md bg-red-50 p-3">
          <p className="mb-1 text-xs font-medium text-red-600">Old Value</p>

          <pre className="overflow-x-auto whitespace-pre-wrap wrap-break-word text-xs text-gray-700">
            {formatValue(change.oldValue)}
          </pre>
        </div>

        <div className="min-w-0 rounded-md bg-green-50 p-3">
          <p className="mb-1 text-xs font-medium text-green-600">New Value</p>

          <pre className="overflow-x-auto whitespace-pre-wrap wrap-break-word text-xs text-gray-700">
            {formatValue(change.newValue)}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default function AuditLogDetails({
  auditLog,
  isSuperAdmin,
  title,
}: AuditLogDetailsProps) {
  const router = useRouter();

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const metadata = auditLog.metadata;

  const changes = metadata?.changes ?? {};

  const updatedFields = metadata?.updatedFields ?? Object.keys(changes);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      weekday: "short",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Copied successfully");
    } catch {
      toast.error("Failed to copy");
    }
  };

  const handleDelete = async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await deleteAuditLog(auditLog.id);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      toast.success("Audit log deleted successfully");
      router.push("/auditLog");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const entityTitle = auditLog.entityType
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 md:px-6">
      <Link
        href="/auditLog"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={16} />
        Back to Audit Logs
      </Link>

      <section className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-gray-900">{title}</h1>

          <p className="mt-1 flex flex-wrap items-center gap-1 text-xs text-gray-500">
            Entity:
            <span className="font-medium text-gray-700">{entityTitle}</span>
            <span className="max-w-64 truncate">[{auditLog.entityId}]</span>
            <button
              type="button"
              title="Copy Entity ID"
              aria-label="Copy Entity ID"
              onClick={() => handleCopy(auditLog.entityId)}
              className="cursor-pointer text-gray-400 transition hover:text-blue-600"
            >
              <Copy size={13} />
            </button>
          </p>
        </div>

        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => {
              setError("");
              setIsDeleteOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
          >
            <Trash2 size={15} />
            Delete
          </button>
        )}
      </section>

      <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
          <DetailItem
            label="Action"
            value={<AuditLogBadge value={auditLog.action} />}
          />

          <DetailItem
            label="Category"
            value={<AuditLogBadge value={auditLog.category} />}
          />

          <DetailItem label="Method" value={auditLog.httpMethod || "N/A"} />

          <DetailItem
            label="User"
            value={
              <div className="space-y-1">
                <p>{auditLog.actorUsername}</p>

                <p className="text-xs font-normal text-gray-500">
                  Email: {auditLog.actorEmail || "N/A"}
                </p>

                <p className="text-xs font-normal text-gray-500">
                  IP Address: {auditLog.ipAddress || "N/A"}
                </p>

                <p className="text-xs font-normal text-gray-500">
                  Role:{" "}
                  <span
                    className={
                      auditLog.actorRole === "SUPER_ADMIN"
                        ? "font-medium text-red-600"
                        : "font-medium text-blue-600"
                    }
                  >
                    {auditLog.actorRole.replaceAll("_", " ")}
                  </span>
                </p>
              </div>
            }
          />

          <DetailItem
            label="Actor ID"
            value={
              <div className="flex items-center gap-2">
                <span className="break-all">{auditLog.actorUserId}</span>

                <button
                  type="button"
                  title="Copy Actor ID"
                  onClick={() => handleCopy(auditLog.actorUserId)}
                  className="shrink-0 cursor-pointer text-gray-400 hover:text-blue-600"
                >
                  <Copy size={13} />
                </button>
              </div>
            }
          />

          <DetailItem
            label="Entity"
            value={
              <div className="flex items-center gap-2">
                <span>{entityTitle}:</span>

                <span className="break-all">{auditLog.entityId}</span>

                <button
                  type="button"
                  title="Copy Entity ID"
                  onClick={() => handleCopy(auditLog.entityId)}
                  className="shrink-0 cursor-pointer text-gray-400 hover:text-blue-600"
                >
                  <Copy size={13} />
                </button>
              </div>
            }
          />

          <DetailItem
            label="Date & Time"
            value={formatDate(auditLog.createdAt)}
          />

          <DetailItem label="Request Path" value={auditLog.path || "N/A"} />

          <DetailItem
            label="User Agent"
            value={
              <span className="break-all text-xs font-normal text-gray-600">
                {auditLog.userAgent || "N/A"}
              </span>
            }
          />
        </div>

        {/* Updated Fields */}
        {auditLog.action === "UPDATE" && (
          <div className="border-t border-gray-100 pt-4">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Updated Fields
            </p>

            {updatedFields.length > 0 ? (
              <div className="mt-3 space-y-3">
                {updatedFields.map((field) => (
                  <UpdatedField
                    key={field}
                    field={field}
                    change={changes[field] ?? {}}
                  />
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-gray-400">
                No updated fields available.
              </p>
            )}
          </div>
        )}

        
        <div className="border-t border-gray-100 pt-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Metadata
          </p>

          {metadata ? (
            <pre className="mt-3 overflow-x-auto rounded-md bg-gray-100 p-3 text-xs leading-5 text-gray-800">
              {JSON.stringify(metadata, null, 2)}
            </pre>
          ) : (
            <p className="mt-3 text-sm text-gray-400">No metadata available.</p>
          )}
        </div>
      </section>

      {isSuperAdmin && (
        <ConfirmDialog
          isOpen={isDeleteOpen}
          title="Delete Audit Log"
          description={`Are you sure you want to permanently delete this audit record for "${auditLog.actorUsername}"? This action cannot be undone.`}
          confirmText="Delete"
          isLoading={isLoading}
          error={error}
          onConfirm={handleDelete}
          onClose={() => {
            if (isLoading) return;
            setIsDeleteOpen(false);
            setError("");
          }}
        />
      )}
    </main>
  );
}
