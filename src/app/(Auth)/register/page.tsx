import AuthHero from "@/components/layout/Auth/AuthHero";
import RegisterForm from "@/features/auth/forms/RegisterForm";

interface RegisterPageProps {
  searchParams: Promise<{
    email?: string;
  }>;
}

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const { email } = await searchParams;
  return (
    <main className="flex min-h-screen">
      <AuthHero />

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <RegisterForm verifiedEmail={email ?? ""} />
      </section>
    </main>
  );
}
