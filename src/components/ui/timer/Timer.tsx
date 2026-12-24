// "use client";

// import { useEffect, useState } from "react";

// interface ExamTimerProps {
//     examId: string;
//   durationMinutes: number;
// }
// export default function Timer({ examId, durationMinutes }: ExamTimerProps) {
//   const totalSeconds = durationMinutes * 60;

//   const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);

//   useEffect(() => {
//     if (totalSeconds <= 0) return;

//     // Unique key for this exam
//     const storageKey = `exam-${examId}-startedAt`;

//     // Get previously saved start time
//     let startedAt = Number(sessionStorage.getItem(storageKey));

//     // Start the timer only if no start time exists
//     if (!startedAt || !Number.isFinite(startedAt)) {
//       startedAt = Date.now();
//       sessionStorage.setItem(storageKey, String(startedAt));
//     }

//     // Calculate the original end time
//     const endTime = startedAt + totalSeconds * 1000;

//     function updateTimer() {
//       const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

//       setRemainingSeconds(remaining);

//       if (remaining === 0) {
//         clearInterval(intervalId);
//       }
//     }

//     const intervalId = setInterval(updateTimer, 1000);
    
//     // Update immediately, then every second
//     updateTimer();

//     return () => clearInterval(intervalId);
//   }, [examId, totalSeconds]);

//   // Convert remaining time to MM:SS
//   const minuts = Math.floor(remainingSeconds ? remainingSeconds / 60 : 0);
//   const seconds = remainingSeconds ? remainingSeconds % 60 : 0;

//   const formattedTime = `${String(minuts).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

//   // Calculate Circiular Progress
//   const progress = totalSeconds > 0 ? remainingSeconds ? remainingSeconds / totalSeconds : 0 : 0;
//   const radius = 35;
//   const circumference = 2 * Math.PI * radius;
//   const strokeOffset = circumference * (1 - progress);

//   // Determine Timer State
//   const isCritical = progress <= 0.1;
//   const isWarning = progress <= 0.25;

//    const progressColor = isCritical
//      ? "#DC2626"
//      : isWarning
//        ? "#D97706"
//        : "#2563EB";

//   const trackColor = isCritical ? "#FEE2E2" : isWarning ? "#FEF3C7" : "#DBEAFE";

//   return (
//     <div className="flex shrink-0 items-center">
//       <svg
//         viewBox="0 0 120 120"
//         className="h-20 w-20"
//         role="timer"
//         aria-label={`${formattedTime} remaining`}
//       >
//         {/* Background Circle */}
//         <circle
//           cx="60"
//           cy="60"
//           r={radius}
//           fill="none"
//           stroke={trackColor}
//           strokeWidth="9"
//         />

//         {/* Progress Circle */}
//         <circle
//           cx="60"
//           cy="60"
//           r={radius}
//           fill="none"
//           stroke={progressColor}
//           strokeWidth="9"
//           strokeDasharray={circumference}
//           strokeDashoffset={strokeOffset}
//           transform="rotate(-90 60 60)"
//           className="transition-all duration-1000"
//         />

//         {/* Remaining Time */}
//         <text
//           x="60"
//           y="60"
//           textAnchor="middle"
//           dominantBaseline="middle"
//           fontSize="12"
//           fontWeight="600"
//           fontFamily="mono"
//           fill="currentColor"
//         >
//           {formattedTime}
//         </text>
//       </svg>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";

interface ExamTimerProps {
  examId: string;
  durationMinutes: number;
  onTimeUp: () => void;
}

export default function Timer({
  examId,
  durationMinutes,
  onTimeUp,
}: ExamTimerProps) {
  const totalSeconds = durationMinutes * 60;

  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);

  // Keep the latest callback without restarting the timer on every render.
  const onTimeUpRef = useRef(onTimeUp);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (totalSeconds <= 0) return;

    const storageKey = `exam-${examId}-startedAt`;

    let startedAt = Number(sessionStorage.getItem(storageKey));

    if (!startedAt || !Number.isFinite(startedAt)) {
      startedAt = Date.now();
      sessionStorage.setItem(storageKey, String(startedAt));
    }

    const endTime = startedAt + totalSeconds * 1000;

    hasTriggeredRef.current = false;

    function updateTimer() {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

      setRemainingSeconds(remaining);

      if (remaining === 0) {
        clearInterval(intervalId);

        if (!hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          onTimeUpRef.current();
        }
      }
    }

    const intervalId = setInterval(updateTimer, 1000);

    updateTimer();

    return () => clearInterval(intervalId);
  }, [examId, totalSeconds]);

  const safeRemainingSeconds = remainingSeconds ?? totalSeconds;

  const minutes = Math.floor(safeRemainingSeconds / 60);
  const seconds = safeRemainingSeconds % 60;

  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const progress = totalSeconds > 0 ? safeRemainingSeconds / totalSeconds : 0;

  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress);

  const isCritical = progress <= 0.1;
  const isWarning = progress <= 0.25;

  const progressColor = isCritical
    ? "#DC2626"
    : isWarning
      ? "#D97706"
      : "#2563EB";

  const trackColor = isCritical ? "#FEE2E2" : isWarning ? "#FEF3C7" : "#DBEAFE";

  return (
    <div className="flex shrink-0 items-center">
      <svg
        viewBox="0 0 120 120"
        className="h-20 w-20"
        role="timer"
        aria-label={`${formattedTime} remaining`}
      >
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth="9"
        />

        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={progressColor}
          strokeWidth="9"
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
          transform="rotate(-90 60 60)"
          className="transition-all duration-1000"
        />

        <text
          x="60"
          y="60"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="12"
          fontWeight="600"
          fontFamily="mono"
          fill="currentColor"
        >
          {formattedTime}
        </text>
      </svg>
    </div>
  );
}
