import DashboardPageLayout from '@/components/layout/Dashboard/DashboardPageLayout'
import { getDiplomas } from '@/features/diplomas/api/getDiplomas';
import DiplomaCard from '@/features/diplomas/components/DiplomaCard';
import { GraduationCap, TriangleAlert } from "lucide-react";

export default async function diplomasPage() {
  const result = await getDiplomas();

  if (!result.ok) {
    return (
      <main className='flex items-center justify-center gap-2 min-h-dvh'>
        <TriangleAlert className='text-yellow-500 size-10' />
        <p className='text-red-500  flex justify-center items-center text-2xl font-mono'>{result.message}</p>
      </main>
    );
  }

  return (
    <DashboardPageLayout title="Diplomas" icon={GraduationCap}>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 p-4'>
        {result.data.map((diploma) => (
          <DiplomaCard
            key={diploma.id}
            title={diploma.title}
            description={diploma.description}
            thumbnail={diploma.image}
          />
        ))}
      </div>
    </DashboardPageLayout>
  );
}
