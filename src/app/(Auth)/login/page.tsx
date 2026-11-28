import AuthHero from "@/components/layout/Auth/AuthHero";
import LoginForm from "../../../features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen">
      <AuthHero />

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <LoginForm />
      </section>
    </main>
  );
}
