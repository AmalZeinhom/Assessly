"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, Pencil, Trash2, CirclePlus } from "lucide-react";

import ActionMenu, {
  type ActionMenuItem,
} from "@/components/ui/menu/ActionMenu";
import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";
import { deleteExam } from "../actions/deleteExam";

interface ExamActionsProps {
  examId: string;
}

export default function ExamActions({ examId }: ExamActionsProps) {
  const router = useRouter();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setIsDeleting(true);
    setError("");

    try {
      const result = await deleteExam(examId);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setIsDialogOpen(false);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const items: ActionMenuItem[] = [
    {
      label: "View",
      icon: Eye,
      variant: "view",
      href: `/examsList/${examId}`,
    },
    {
      label: "Edit",
      icon: Pencil,
      variant: "edit",
      href: `/examsList/${examId}/edit`,
    },
    {
      label: "Add Question",
      icon: CirclePlus,
      variant: "add",
      href: `/examsList/${examId}/questions/new`,
    },
    {
      label: "Delete",
      icon: Trash2,
      variant: "delete",
      onClick: () => {
        setError("");
        setIsDialogOpen(true);
      },
    },
  ];

  return (
    <>
      <ActionMenu items={items} />

      <ConfirmDialog
        isOpen={isDialogOpen}
        title="Delete Exam"
        description="Are you sure you want to delete this exam? This action cannot be undone."
        confirmText="Delete Exam"
        isLoading={isDeleting}
        error={error}
        onConfirm={handleDelete}
        onClose={() => {
          if (!isDeleting) setIsDialogOpen(false);
        }}
      />
    </>
  );
}
