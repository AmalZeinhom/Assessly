import { notFound } from "next/navigation";

import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import getExamById from "@/features/exams/api/getExamById";
import { getDiplomas } from "@/features/diplomas/api/getDiplomas";
import ExamForm from "@/features/exams/components/ExamForm";

interface EditExamPageProps {
  params: Promise<{ examId: string }>;
}

export default async function EditExamPage({ params }: EditExamPageProps) {
  const { examId } = await params;
  const [exam, diplomasResult] = await Promise.all([
    getExamById(examId),
    getDiplomas({ page: 1, limit: 100 }),
  ]);

  if (!exam) notFound();

  if (!diplomasResult.ok) {
    throw new Error(diplomasResult.message);
  }

  return (
    <>
      <AdminBreadcrumbs currentLabel="Edit Exam" examTitle={exam.title} />
      <ExamForm
        mode="edit"
        initialData={exam}
        diplomas={diplomasResult.data}
      />
    </>
  );
}
