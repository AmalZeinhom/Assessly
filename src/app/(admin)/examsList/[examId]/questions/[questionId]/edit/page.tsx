import { notFound } from "next/navigation";

import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";
import getQuestionById from "@/features/questions/api/getQuestionById";
import getExamById from "@/features/exams/api/getExamById";

interface EditExamQuestionPageProps {
  params: Promise<{ examId: string; questionId: string }>;
}

export default async function EditExamQuestion({
  params,
}: EditExamQuestionPageProps) {
  const { examId, questionId } = await params;
  const [questionResponse, exam] = await Promise.all([
    getQuestionById(questionId),
    getExamById(examId),
  ]);
  const question = questionResponse.payload.question;

  if (!exam || question.examId !== examId) notFound();

  return (
    <>
      <AdminBreadcrumbs
        currentLabel="Edit Question"
        examTitle={exam.title}
        questionTitle={question.text}
      />
      <div>EditExamQuestion</div>
    </>
  );
}
