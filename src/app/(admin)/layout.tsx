import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import AdminSidebar from "@/features/admin/components/AdminSidebar";
// import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";
// import { redirect } from "next/navigation";
import { ReactNode } from "react";

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  //  const user = await getCurrentUser();

  //  if (!user) {
  //    redirect("/login");
  //  }

  //  if (user.role !== "ADMIN" || user.role === "SUPER_ADMIN") {
  //    redirect("/dashboard");
  //  }
  return (
    <div className="grid min-h-screen grid-cols-[244px_minmax(0,1fr)]">
      <AdminSidebar />

      <main className="min-w-0 bg-gray-50">
        <AdminBreadcrumbs />
        {children}
      </main>
    </div>
  );
}
