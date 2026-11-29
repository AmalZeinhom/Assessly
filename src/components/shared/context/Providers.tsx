"use client";

import TooltipProvider from "@/components/ui/tooltip/TooltipProvider";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

interface ProvidersProps {
  children: ReactNode;
}
export default function Provider({ children }: ProvidersProps) {
  return (
    <TooltipProvider delayDuration={500}>
      {children}
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 2000,
        }}
      />
    </TooltipProvider>
  );
}
