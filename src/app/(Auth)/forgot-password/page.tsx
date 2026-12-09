import AuthHero from '@/components/layout/Auth/AuthHero'
import ForgotEmailForm from '@/features/auth/forms/ForgotEmailForm'
import React from 'react'

export default function forgotPassword() {
  return (
    <main className="flex min-h-screen">
          <AuthHero />
    
          <section className="flex flex-1 items-center justify-center px-6 py-12">
            <ForgotEmailForm />
          </section>
        </main>
  )
}
