import AuthHero from "@/components/layout/Auth/AuthHero";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function layout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh min-w-0 flex-1">
      <AuthHero />
      <main className="flex min-w-0 flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        {children}
      </main>
    </div>
  );
}
