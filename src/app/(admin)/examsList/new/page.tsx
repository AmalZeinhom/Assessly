import { getDiplomas } from "@/features/diplomas/api/getDiplomas";
import ExamForm from "@/features/exams/components/ExamForm";

export const dynamic = "force-dynamic";

export default async function CreateNewExam() {
  const diplomasResult = await getDiplomas({ page: 1, limit: 100 });

  if (!diplomasResult.ok) {
    throw new Error(diplomasResult.message);
  }

  return <ExamForm mode="create" diplomas={diplomasResult.data} />;
}
