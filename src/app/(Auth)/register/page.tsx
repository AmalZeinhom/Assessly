import AuthHero from '@/components/layout/Auth/AuthHero'
import RegisterForm from '@/features/auth/components/RegisterForm'
import React from 'react'

export default function page() {
  return (
    <main className="flex min-h-screen">
          <AuthHero />
    
          <section className="flex flex-1 items-center justify-center px-6 py-12">
            <RegisterForm />
          </section>
        </main>
  )
}
