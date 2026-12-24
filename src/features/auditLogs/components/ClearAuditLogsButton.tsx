"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";
import { clearAuditLogs } from "../actions/clearAuditLogs";
import Button from "@/components/ui/button/Button";

interface ClearAuditLogsButtonProps {
  disabled?: boolean;
}

export default function ClearAuditLogsButton({
  disabled = false,
}: ClearAuditLogsButtonProps) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClearAll = async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await clearAuditLogs();

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setIsOpen(false);
      router.replace("/auditLog");
      router.refresh();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="distructive"
        disabled={disabled}
        onClick={() => {
          setError("");
          setIsOpen(true);
        }}
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 size={16} />
        Clear All Audits
      </Button>

      <ConfirmDialog
        isOpen={isOpen}
        title="Clear All Audit Logs"
        description="Are you sure you want to permanently delete all audit log records? This action cannot be undone."
        confirmText="Clear All"
        isLoading={isLoading}
        error={error}
        onConfirm={handleClearAll}
        onClose={() => {
          if (isLoading) return;

          setIsOpen(false);
          setError("");
        }}
      />
    </>
  );
}
