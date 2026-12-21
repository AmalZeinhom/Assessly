import { notFound } from "next/navigation";

import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import getDiplomaById from "@/features/diplomas/api/getDiplomaById";

interface EditDiplomaPageProps {
  params: Promise<{ diplomasListId: string }>;
}

export default async function EditDiploma({ params }: EditDiplomaPageProps) {
  const { diplomasListId } = await params;
  const response = await getDiplomaById(diplomasListId);
  const diploma = response?.payload?.diploma;

  if (!diploma) {
    notFound();
  }

  return (
    <>
      <AdminBreadcrumbs
        currentLabel="Edit Diploma"
        diplomaTitle={diploma.title}
      />
      <div>EditDiploma</div>
    </>
  );
}
