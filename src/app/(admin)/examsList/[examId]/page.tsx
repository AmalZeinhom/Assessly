import { notFound } from "next/navigation";

import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";
import getExamById from "@/features/exams/api/getExamById";
import getExamQuestions from "@/features/exams/api/getExamQuestions";
import ExamDetails from "@/features/exams/components/ExamDetails";

interface ExamDetailsPageProps {
  params: Promise<{ examId: string }>;
}

export default async function ExamDetailsPage({
  params,
}: ExamDetailsPageProps) {
  const { examId } = await params;

  const [exam, questionsResponse, user] = await Promise.all([
    getExamById(examId),
    getExamQuestions(examId),
    getCurrentUser(),
  ]);

  if (!exam) notFound();

  const isSuperAdmin = user?.role === "SUPER_ADMIN";
  const questions = questionsResponse.payload.questions;

  return (
    <>
      <AdminBreadcrumbs currentLabel={exam.title} />

      <ExamDetails
        exam={exam}
        questions={questions}
        isSuperAdmin={isSuperAdmin}
      />
    </>
  );
}
