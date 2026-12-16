"use client";

import { useState } from "react";
import { useCountDown } from "../hooks/useCountDown";
import { sendEmailVerification } from "../api/sendEmail";
import toast from "react-hot-toast";
import Toast from "@/components/ui/toast/Toast";

const COOLDOWN_SECONDS = 60;

function formatTime(total: number) {
  const min = String(Math.floor(total / 60)).padStart(2, "0");
  const sec = String(total % 60).padStart(2, "0");

  return `${min}:${sec}`;
}
export default function ResendOTP({ email }: { email: string }) {
  const { remaining, isRunning, isInitialized, start } = useCountDown(
    COOLDOWN_SECONDS,
    `otp-resend-${email}`,
  );
  const [sending, setSending] = useState(false);

  async function handleResend() {
    setSending(true);

    try {
      const result = await sendEmailVerification({ email });

      if (!result.ok) {
        const errorMessage =
          result.code === "NETWORK"
            ? "Check your internet connection"
            : "Failed to resend verification code";

        toast.custom((t) => (
          <Toast message={errorMessage} visible={t.visible} />
        ));

        return;
      }

      const successMessage = "A new code has been sent.";

      toast.custom((t) => (
        <Toast message={successMessage} visible={t.visible} />
      ));

      start(); // start the cooldown again
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="text-center text-gray-500 text-md">
      {isInitialized && isRunning ? (
        <p>
          You can request another code in:{" "}
          <span className="font-medium tabular-nums">
            {formatTime(remaining)}
          </span>
        </p>
      ) : (
        <button
          type="button"
          className="text-blue-600 cursor-pointer hover:underline disabled:opacity-60"
          disabled={sending}
          onClick={handleResend}
        >
          {sending ? "Sending..." : "Resend Code"}
        </button>
      )}
    </div>
  );
}
