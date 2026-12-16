"use client";

import Button from "@/components/ui/button/Button";
import { deleteUserProfile } from "../actions/deleteUserProfile";
import { useState } from "react";
import toast from "react-hot-toast";
import Toast from "@/components/ui/toast/Toast";
import { useRouter } from "next/navigation";
import { BadgeExclamationPoint } from "lucide-react";

interface DeleteAccountDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DeleteProfileDialog({
  isOpen,
  onClose,
}: DeleteAccountDialogProps) {
  const router = useRouter();

  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleDelete = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if(isDeleting) return;

    setError("")
    setIsDeleting(false)

    try {
        const result = await deleteUserProfile();

    if (!result.ok) {
      const messages = {
        FORBIDDEN: "Forbidden - super admin accounts cannot be deleted",
        UNKNOWN: "Failed to delete your account, please try again",
        NETWORK: "Check your internet connection",
      };

      setError(messages[result.code]);
      return
    }

     toast.custom((t) => (
       <Toast message="Account deleted successfully." visible={t.visible} />
     ));

     onClose();
     router.replace("/send-email");
    } finally {
        setIsDeleting(false)
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-account"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <form className="space-y-7 flex flex-col justify-center items-center" noValidate onSubmit={handleDelete}>
          <span className="flex justify-center items-center text-red-600 bg-red-100 rounded-full h-10 w-10">
            <BadgeExclamationPoint size={24} />
          </span>
          <div className="flex flex-col justify-center items-center gap-2.5">
            <h2 className="font-mono text-xl text-red-600 text-center">
              Are you sure you want to delete your account?
            </h2>
            <p className="text-xs text-gray-600 text-center font-mono">
              This action is permanent and cannot be undone.
            </p>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="w-full flex items-center justify-between gap-2.5">
            <Button
              type="submit"
              variant="distructive"
              aria-label="Delete Account"
              disabled={isDeleting}
              className="h-11 w-full rounded-lg  cursor-pointer font-medium  disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              aria-label="Cancel Delete Account"
              disabled={isDeleting}
              onClick={onClose}
              className="h-11 w-full rounded-lg cursor-pointer font-mediumdisabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
