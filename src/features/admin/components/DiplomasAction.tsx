"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ActionMenu, {
  type ActionMenuItem,
} from "@/components/ui/menu/ActionMenu";
import ConfirmDialog from "@/components/ui/dialog/ConfirmDialog";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { deleteDiploma } from "../actions/deleteDiploma";

interface DiplomaActionsProps {
  diplomaId: string;
}

export default function DiplomaActions({
  diplomaId,
}: DiplomaActionsProps) {
  const router = useRouter();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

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

  const items: ActionMenuItem[] = [
    {
      label: "View",
      icon: Eye,
      variant: "view",
      href: `/diplomasList/${diplomaId}`,
    },
    {
      label: "Edit",
      icon: Pencil,
      variant: "edit",
      href: `/diplomasList/${diplomaId}/edit`,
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