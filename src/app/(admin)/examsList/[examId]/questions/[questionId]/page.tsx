import { notFound } from "next/navigation";

import getQuestionById from "@/features/questions/api/getQuestionById";
import QuestionDetails from "@/features/questions/components/QuestionDetails";
import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";
import getExamById from "@/features/exams/api/getExamById";
import AdminBreadcrumbs from "@/features/admin/components/AdminBreadcrumbs";

interface QuestionDetailsPageProps {
  params: Promise<{
    examId: string;
    questionId: string;
  }>;
}

export const dynamic = "force-dynamic";

export default async function QuestionDetailsPage({
  params,
}: QuestionDetailsPageProps) {
  const { examId, questionId } = await params;

  const [questionResponse, user, exam] = await Promise.all([
    getQuestionById(questionId),
    getCurrentUser(),
    getExamById(examId),
  ]);

  const question = questionResponse.payload.question;

 if (!exam || question.examId !== examId) {
   notFound();
 }


  const isSuperAdmin = user?.role === "SUPER_ADMIN";

  return (
    <>
      <AdminBreadcrumbs
        currentLabel={question.text}
        examTitle={exam.title}
      />
      <QuestionDetails
        question={question}
        isSuperAdmin={isSuperAdmin}
        exam={exam}
      />
    </>
  );
}
