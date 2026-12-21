import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import getDiplomaById from "@/features/diplomas/api/getDiplomaById";
import DiplomaForm from "@/features/diplomas/components/DiplomaForm";

interface EditDiplomaPageProps {
  params: Promise<{
    diplomasListId: string;
  }>;
}

export default async function EditDiplomaPage({
  params,
}: EditDiplomaPageProps) {
  const { diplomasListId } = await params;

  const response = await getDiplomaById(diplomasListId);

  const diploma = response?.payload?.diploma?.title

  

  return (
    <>
      <AdminBreadcrumbs
        currentLabel="Edit Diploma"
        diplomaTitle={diploma}
      />
      <DiplomaForm mode="edit" initialData={response.payload.diploma}  />
      
    </>
  );
}