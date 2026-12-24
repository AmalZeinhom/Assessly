import DashboardPageLayout from "@/components/layout/Dashboard/DashboardPageLayout";
import getDiplomaById from "@/features/diplomas/api/getDiplomaById";
import getExamQuestions from "@/features/exams/api/getExamQuestions";
import getExams from "@/features/exams/api/getExams";
import ExamSession from "@/features/exams/components/ExamSession";
import { CircleQuestionMark } from "lucide-react";

interface ExamPageProps {
  params: Promise<{
    diplomaId: string;
    examId: string;
  }>;
}

export default async function ExamIdPage({ params }: ExamPageProps) {
  const { diplomaId, examId } = await params;

  const [questionsResult, examsResult, diplomaResult] = await Promise.all([
    getExamQuestions(examId),
    getExams({ diplomaId, limit: 100 }),
    getDiplomaById(diplomaId)
  ]);

  const questions = questionsResult.payload.questions;

  const currentExam = examsResult.payload.data.find(
    (exam) => exam.id === examId,
  );


  const publicQuestions = questions.map(({ id, text, answers }) => ({
    id,
    text,
    answers: answers.map(({ id, text }) => ({ id, text })),
  }));

  const diplomaTitle = diplomaResult.payload.diploma.title

  return (
    <DashboardPageLayout
      title={`${currentExam?.title}`}
      label={`Diplomas / ${currentExam?.diploma?.title} / ${currentExam?.title}`}
      backHref={`/diplomas/${diplomaId}/exams`}
      icon={CircleQuestionMark}
    >
      <section className="mx-3 w-auto bg-surface p-4 sm:p-6">
        <ExamSession
          examId={examId}
          diplomaId={diplomaId}
          examTitle={currentExam?.title ?? "Exam"}
          questions={publicQuestions}
          diplomaTitle={diplomaTitle}
          durationMinutes={currentExam?.duration ?? 0}
        />
      </section>
    </DashboardPageLayout>
  );
}
