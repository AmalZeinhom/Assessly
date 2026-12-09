import AuthHero from '@/components/layout/Auth/AuthHero';
import ResetPasswordForm from '@/features/auth/forms/ResetPasswordForm';
import React from 'react'

export default function resetPassword() {
  return (
    <main className="flex min-h-screen">
      <AuthHero />

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <ResetPasswordForm />
      </section>
    </main>
  );
}
