import DashboardPageLayout from "@/components/layout/Dashboard/DashboardPageLayout";
import { getDiplomas } from "@/features/diplomas/api/getDiplomas";
import DiplomasList from "@/features/diplomas/components/DiplomasList";
import { GraduationCap, TriangleAlert } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DiplomasPage() {
  const result = await getDiplomas({ page: 1, limit: 6 });

  if (!result.ok) {
    return (
      <main className="flex min-h-dvh items-center justify-center gap-2">
        <TriangleAlert className="size-10 text-yellow-500" />
        <p className="flex items-center justify-center font-mono text-2xl text-red-500">
          {result.message}
        </p>
      </main>
    );
  }


  return (
    <DashboardPageLayout title="Diplomas" icon={GraduationCap} label="Diplomas">
      <DiplomasList
        initialDiplomas={result.data}
        initialMetadata={result.metadata}
      />
    </DashboardPageLayout>
  );
}
