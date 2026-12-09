import AuthHero from "@/components/layout/Auth/AuthHero";
import SendEmailForm from "@/features/auth/forms/SendEmailForm";

export default function sendEmail() {
  return (
    <main className="flex min-h-screen">
      <AuthHero />

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <SendEmailForm />
      </section>
    </main>
  );
}
