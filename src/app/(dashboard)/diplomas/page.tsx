import DashboardPageLayout from '@/components/layout/Dashboard/DashboardPageLayout'
import { GraduationCap } from "lucide-react";

export default function diplomasPage() {
  return (
    <DashboardPageLayout title="Diplomas" icon={GraduationCap}>
      <h1>Front-end Diplomas</h1>
    </DashboardPageLayout>
  );
}
