import { notFound } from "next/navigation";

import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import getExamById from "@/features/exams/api/getExamById";
import { getDiplomas } from "@/features/diplomas/api/getDiplomas";
import ExamForm from "@/features/exams/components/ExamForm";
import getExamQuestions from "@/features/exams/api/getExamQuestions";
import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";

interface EditExamPageProps {
  params: Promise<{ examId: string }>;
}

export default async function EditExamPage({ params }: EditExamPageProps) {
  const { examId } = await params;
  const [exam, diplomasResult, questionsResponse, user] = await Promise.all([
    getExamById(examId),
    getDiplomas({ page: 1, limit: 100 }),
    getExamQuestions(examId),
    getCurrentUser(),
  ]);

  if (!exam) notFound();

  if (!diplomasResult.ok) {
    throw new Error(diplomasResult.message);
  }

    const isSuperAdmin = user?.role === "SUPER_ADMIN";
    const questions = questionsResponse.payload.questions;


  return (
    <>
      <AdminBreadcrumbs currentLabel="Edit Exam" examTitle={exam.title} />
      <ExamForm
        mode="edit"
        exam={exam}
        initialData={exam}
        questions={questions}
        isSuperAdmin={isSuperAdmin}
        diplomas={diplomasResult.data}
      />
    </>
  );
}
