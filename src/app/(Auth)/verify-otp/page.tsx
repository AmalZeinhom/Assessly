import AuthHero from "@/components/layout/Auth/AuthHero";
import VerifyOTPForm from "@/features/auth/forms/VerifyOTPForm";
import React from "react";

export default function verifyOTP() {
  return (
    <main className="flex min-h-screen">
      <AuthHero />

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <VerifyOTPForm />
      </section>
    </main>
  );
}
