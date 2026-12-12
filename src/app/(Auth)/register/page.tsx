import RegisterForm from "@/features/auth/forms/RegisterForm";

interface RegisterPageProps {
  searchParams: Promise<{
    email?: string;
  }>;
}

export default async function register({ searchParams }: RegisterPageProps) {
  const { email } = await searchParams;
  return <RegisterForm verifiedEmail={email ?? ""} />;
}
