import DashboardPageLayout from "@/components/layout/Dashboard/DashboardPageLayout";
import getDiplomaById from "@/features/diplomas/api/getDiplomaById";
import getExams from "@/features/exams/api/getExams";
import ExamCard from "@/features/exams/components/ExamCard";
import { BookOpenCheck, TriangleAlert } from "lucide-react";

interface ExamsPageProps {
  params: Promise<{
    diplomaId: string;
  }>;
}

export default async function ExamsPage({ params }: ExamsPageProps) {
  const { diplomaId } = await params;

  const [diplomaResult, examsResult] = await Promise.all([
    getDiplomaById(diplomaId),
    getExams({
      diplomaId,
      page: 1,
      limit: 100,
    }),
  ]);


  if (!examsResult.status) {
    return (
      <DashboardPageLayout
        title={`${diplomaResult.payload.diploma.title} Exams`}
        label={`Diplomas / ${diplomaResult.payload.diploma.title} / Exams`}
        icon={BookOpenCheck}
        backHref="/diplomas"
      >
        <div className="flex min-h-60 items-center justify-center gap-3">
          <TriangleAlert className="size-8 text-yellow-500" />
          <p className="text-red-500">Failed to load exams.</p>
        </div>
      </DashboardPageLayout>
    );
  }

  const exams = examsResult.payload.data;

  return (
    <DashboardPageLayout
      title={`${diplomaResult.payload.diploma.title} Exams`}
      label={`Diplomas / ${diplomaResult.payload.diploma.title} / Exams`}
      icon={BookOpenCheck}
      backHref="/diplomas"
    >
      <section className="space-y-3 px-6">
        {exams.length > 0 ? (
          exams.map((exam) => <ExamCard key={exam.id} exam={exam} />)
        ) : (
          <div className="flex min-h-60 items-center justify-center">
            <p className="text-gray-500">
              No exams available for this diploma yet.
            </p>
          </div>
        )}

        {exams.length > 0 && (
          <p className="py-4 text-center text-sm text-gray-500">End of list</p>
        )}
      </section>
    </DashboardPageLayout>
  );
}
