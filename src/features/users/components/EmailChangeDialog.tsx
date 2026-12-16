"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { X, ArrowLeft } from "lucide-react";

import requestEmailChange from "../actions/requestEmailChange";
import confirmEmailChange from "../actions/confirmEmailChange";
import OTPInput from "@/components/ui/input/OTPInput/OTPInput";
import ResendOTP from "@/features/auth/components/ResendOTP";
import { email } from "zod";

interface EmailChangeDialogProps {
  isOpen: boolean;
  currentEmail: string;
  onClose: () => void;
  onEmailChange: (email: string) => void;
}

type DialogStep = "email" | "verification";

export default function EmailChangeDialog({
  isOpen,
  currentEmail,
  onClose,
  onEmailChange,
}: EmailChangeDialogProps) {
  const router = useRouter();

  const [step, setStep] = useState<DialogStep>("email");
  const [newEmail, setNewEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    if (isPending) return;

    setStep("email");
    setNewEmail("");
    setCode("");
    setError("");
    onClose();
  };

  const handleRequestCode = async (
    event: React.SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setError("");

    if (newEmail.trim().toLowerCase() === currentEmail.toLowerCase()) {
      setError("This is already your current email address.");
      return;
    }

    setIsPending(true);

    try {
      const result = await requestEmailChange({
        newEmail: newEmail.trim(),
      });

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setStep("verification");
    } finally {
      setIsPending(false);
    }
  };

  const handleVerifyCode = async () => {
    setError("");
    setIsPending(true);

    try {
      const result = await confirmEmailChange({ code });

      if (!result.ok) {
        setError(result.message);
        return;
      }

      onEmailChange(newEmail.trim());

      setStep("email");
      setNewEmail("");
      setCode("");
      setError("");

      router.refresh();
      onClose();
    } finally {
      setIsPending(false);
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
        aria-labelledby="email-dialog-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step === "verification" && (
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setCode("");
                  setError("");
                }}
                disabled={isPending}
                aria-label="Back to email"
                className="rounded-full p-1 text-gray-500 hover:bg-gray-100 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
            )}

            <h2
              id="email-dialog-title"
              className="text-lg font-semibold text-gray-900"
            >
              {step === "email" ? "Change Email Address" : "Verify Your Email"}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={isPending}
            aria-label="Close dialog"
            className="rounded-full p-1 text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {step === "email" ? (
          <form onSubmit={handleRequestCode} className="space-y-5" noValidate>
            <p className="text-sm text-gray-600">
              Enter your new email address. We will send a verification code to
              confirm the change.
            </p>

            <div className="space-y-2">
              <label
                htmlFor="new-email"
                className="block text-sm font-medium text-gray-700"
              >
                New email address
              </label>

              <input
                id="new-email"
                type="email"
                autoComplete="email"
                value={newEmail}
                onChange={(event) => setNewEmail(event.target.value)}
                placeholder="Enter your new email"
                required
                disabled={isPending}
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending || !newEmail.trim()}
              className="h-11 w-full rounded-lg bg-blue-600 cursor-pointer font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Sending..." : "Send Verification Code"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className="space-y-5">
            <p className="text-sm text-gray-600">
              Please enter the verification code sent to{" "}
              <span className="font-medium text-gray-900">{newEmail}</span>.
            </p>

            <OTPInput
              name="code"
              id="verification-code"
              value={code}
              onChange={(value) => {
                setCode(value);
                setError("");
              }}
              status={error ? "error" : "default"}
              errorMessage={error}
              className="flex justify-center"
              disabled={isPending}
            />

            <ResendOTP email={newEmail} />

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending || code.length !== 6}
              className="h-11 w-full rounded-lg bg-blue-600 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Verifying..." : "Verify Email"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
