import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  if (user.role === "ADMIN" || user.role === "SUPER_ADMIN") {
    redirect("/diplomasList");
  }

  redirect("/diplomas");
}
