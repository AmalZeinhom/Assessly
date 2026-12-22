// import { notFound, redirect } from "next/navigation";

// import getDiplomaById from "@/features/diplomas/api/getDiplomaById";
// import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";
// import DiplomaDetails from "@/features/diplomas/components/DiplomaDetails";

// interface DiplomaDetailsPageProps {
//   params: Promise<{ diplomasListId: string }>;
// }

// export default async function DiplomaDetailsPage({
//   params,
// }: DiplomaDetailsPageProps) {
//   const { diplomasListId } = await params;

//   const [response, user] = await Promise.all([
//     getDiplomaById(diplomasListId),
//     getCurrentUser(),
//   ]);

//   if (!user) redirect("/login");

// if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
//   redirect("/dashboard");
// }

//  return (
//    <DiplomaDetails diploma={response.payload.diploma} userRole= {user?.role} />
//  );
// }
import { redirect } from "next/navigation";

import getDiplomaById from "@/features/diplomas/api/getDiplomaById";
import DiplomaDetails from "@/features/diplomas/components/DiplomaDetails";
import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";

interface DiplomaDetailsPageProps {
  params: Promise<{ diplomasListId: string }>;
}

export default async function DiplomaDetailsPage({
  params,
}: DiplomaDetailsPageProps) {
  const { diplomasListId } = await params;


    const [response, user] = await Promise.all([
      getDiplomaById(diplomasListId),
      getCurrentUser(),
    ]);

    if (!user) redirect("/login");

  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    redirect("/dashboard");
  }

  const diploma = response.payload.diploma

  return (
    <>
      <AdminBreadcrumbs currentLabel={diploma.title} />
      <DiplomaDetails
        diploma={response.payload.diploma}
        userRole={user.role}
        diplomaId={diplomasListId}
      />
    </>
  );
}
