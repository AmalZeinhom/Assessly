"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Eye, Trash2 } from "lucide-react";

import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";

import { deleteAuditLog } from "../actions/deleteAuditLog";
import { clearAuditLogs } from "../actions/clearAuditLogs";

import AuditLogBadge from "./AuditLogBadge";
import { AuditLog } from "../types/auditLog.types";
import ActionMenu from "@/components/ui/menu/ActionMenu";
import toast from "react-hot-toast";
import Toast from "@/components/ui/toast/Toast";

interface AuditLogsTableProps {
  logs: AuditLog[];
  isSuperAdmin: boolean;
}

export default function AuditLogsTable({
  logs,
  isSuperAdmin,
}: AuditLogsTableProps) {
  const router = useRouter();

  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isClearOpen, setIsClearOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (!selectedLog) return;

    setIsLoading(true);
    setError("");

    try {
      const result = await deleteAuditLog(selectedLog.id);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setIsDeleteOpen(false);
      setSelectedLog(null);

      router.refresh();
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearAll = async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await clearAuditLogs();

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setIsClearOpen(false);

      router.replace("/auditLog");
      router.refresh();
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyEntityId = async (entityId: string) => {
    try {
      await navigator.clipboard.writeText(entityId);
      toast.custom((t) => (
        <Toast message="Entity Id copied successfully" visible={t.visible} />
      ));
    } catch {
      toast.custom((t) => (
        <Toast message="Failed to copy Entity ID" visible={t.visible} />
      ));
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      weekday: "short",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <>
      <section className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Audit History
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Track administrative actions and changes.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="bg-blue-600 text-xs font-semibold uppercase tracking-wide text-white">
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Entity</th>
                <th className="px-4 py-3">Time</th>
                <th className="w-16 px-4 py-3 text-center">More</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {logs.length > 0 ? (
                logs.map((log) => (
                  <tr key={log.id} className="transition hover:bg-blue-50/40">
                    <td className="px-4 py-3">
                      <div className="flex flex-col items-start gap-1.5">
                        <AuditLogBadge value={log.action} />

                        <span className="text-xs text-gray-400">
                          Method: {log.httpMethod || "N/A"}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="min-w-44">
                        <p className="text-sm font-medium text-gray-900">
                          {log.actorUsername}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-500">
                          {log.actorEmail}
                        </p>

                        <span
                          className={`mt-1 inline-block text-xs font-medium ${
                            log.actorRole === "SUPER_ADMIN"
                              ? "text-red-600"
                              : "text-blue-600"
                          }`}
                        >
                          {log.actorRole.replaceAll("_", " ")}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="min-w-48">
                        <p className="text-sm font-medium capitalize text-gray-800">
                          {log.entityType}
                        </p>

                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                          <span className="max-w-48 truncate">
                            {log.entityId}
                          </span>

                          <button
                            type="button"
                            title="Copy entity ID"
                            onClick={() => handleCopyEntityId(log.entityId)}
                            className="shrink-0 cursor-pointer text-gray-400 transition hover:text-blue-600"
                          >
                            <Copy size={13} />
                          </button>
                        </p>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <time
                        dateTime={log.createdAt}
                        className="whitespace-nowrap text-xs leading-5 text-gray-600"
                      >
                        {formatDate(log.createdAt)}
                      </time>
                    </td>

                    <td className="px-4 py-3 text-center">
                      <ActionMenu
                        items={[
                          {
                            label: "View",
                            icon: Eye,
                            href: `/auditLog/${log.id}`,
                            variant: "view",
                          },
                          ...(isSuperAdmin
                            ? [
                                {
                                  label: "Delete",
                                  icon: Trash2,
                                  variant: "delete" as const,
                                  onClick: () => {
                                    setSelectedLog(log);
                                    setError("");
                                    setIsDeleteOpen(true);
                                  },
                                },
                              ]
                            : []),
                        ]}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-16 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                        <Eye size={22} />
                      </div>

                      <p className="text-sm font-semibold text-gray-800">
                        No audit logs found
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        There are no records matching your current filters.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {isSuperAdmin && (
        <>
          <ConfirmDialog
            isOpen={isDeleteOpen}
            title="Delete Audit Log"
            description={`Are you sure you want to permanently delete the audit record for "${selectedLog?.actorUsername}"? This action cannot be undone.`}
            confirmText="Delete"
            isLoading={isLoading}
            error={error}
            onConfirm={handleDelete}
            onClose={() => {
              if (isLoading) return;
              setIsDeleteOpen(false);
              setSelectedLog(null);
              setError("");
            }}
          />

          <ConfirmDialog
            isOpen={isClearOpen}
            title="Clear All Audit Logs"
            description="Are you sure you want to permanently delete all audit log records? This action cannot be undone."
            confirmText="Clear All"
            isLoading={isLoading}
            error={error}
            onConfirm={handleClearAll}
            onClose={() => {
              if (isLoading) return;
              setIsClearOpen(false);
              setError("");
            }}
          />
        </>
      )}
    </>
  );
}
