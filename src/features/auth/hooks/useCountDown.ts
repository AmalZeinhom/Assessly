"use client";

import { useCallback, useEffect, useState } from "react";

// storageKey is used to store the countdown state in sessionStorage, the key where store the deadline is `otp-resend-${email}` where email is the email address of the user. This ensures that each user has their own countdown state.
export function useCountDown(seconds: number, storageKey: string) {
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);

  // Restore the countdown after mounting or refreshing
  useEffect(() => {
    const savedValue = sessionStorage.getItem(storageKey);

    let deadline: number | null = null;

    if (savedValue === null) {
      deadline = Date.now() + seconds * 1000;
      sessionStorage.setItem(storageKey, String(deadline));
    } else if (savedValue !== "0") {
      const savedEndsAt = Number(savedValue);

      // Number.isFinite(savedEndsAt) ensures that the saved value is a valid number and not NaN or Infinity. The check savedEndsAt > Date.now() ensures that the saved deadline is still in the future. If both conditions are met, we restore the countdown from the saved deadline. Otherwise, we reset the countdown by setting the storage value to "0".
      if (Number.isFinite(savedEndsAt) && savedEndsAt > Date.now()) {
        deadline = savedEndsAt;
      } else {
        sessionStorage.setItem(storageKey, "0");
      }
    }

    const timeoutId = window.setTimeout(() => {
      setEndsAt(deadline);
      setRemaining(
        deadline === null
          ? 0
          : Math.max(0, Math.ceil((deadline - Date.now()) / 1000)),
      );
      setIsInitialized(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [seconds, storageKey]);

  // Reset the countdown when the endsAt value changes.
  useEffect(() => {
    if (endsAt === null) return;

    const tick = () => {
      const timeLeft = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));

      setRemaining(timeLeft);

      if (timeLeft === 0) {
        setEndsAt(null);
        sessionStorage.setItem(storageKey, "0");
      }
    };

    tick();

    const id = setInterval(tick, 1000);

    return () => clearInterval(id);
  }, [endsAt, storageKey]);

  // Start or restart the countdown
  const start = useCallback(() => {
    const deadline = Date.now() + seconds * 1000;

    sessionStorage.setItem(storageKey, String(deadline));
    setEndsAt(deadline);
    setRemaining(seconds);
  }, [seconds, storageKey]);

  return {
    remaining,
    isRunning: endsAt !== null,
    isInitialized,
    start,
  };
}
