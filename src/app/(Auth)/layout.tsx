import AuthHero from "@/components/layout/Auth/AuthHero";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function layout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen">
      <AuthHero />
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        {children}
      </main>
    </div>
  );
}
