import { notFound } from "next/navigation";

import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import CreateQuestionForm from "@/features/questions/components/CreateQuestionForm";
import getExamById from "@/features/exams/api/getExamById";

interface AddNewQuestionPageProps {
  params: Promise<{ examId: string }>;
}

export default async function AddNewQuestion({ params }: AddNewQuestionPageProps) {
  const { examId } = await params;
  const exam = await getExamById(examId);

  if (!exam) notFound();

  return (
    <>
      <AdminBreadcrumbs
        currentLabel="Add New Question"
        examTitle={exam.title}
      />
      <CreateQuestionForm examId={exam.id} examTitle={exam.title} />
    </>
  );
}
