import { notFound } from "next/navigation";

import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import getExamById from "@/features/exams/api/getExamById";
import ExamDetails from "@/features/exams/components/ExamDetails";

interface ExamDetailsPageProps {
  params: Promise<{ examId: string }>;
}

export default async function ExamDetailsPage({
  params,
}: ExamDetailsPageProps) {
  const { examId } = await params;
  const exam = await getExamById(examId);

  if (!exam) notFound();

  return (
    <>
      <AdminBreadcrumbs currentLabel={exam.title} />
      <ExamDetails exam={exam} />
    </>
  );
}
