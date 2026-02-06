import { PageContainer } from "@/components/layout/page-container";
import { PharmaciesTable } from "@/features/pharmacies";

export default function PharmaciesPage() {
  return (
    <PageContainer
      title="Аптеки"
      description="Управление аптеками"
    >
      <PharmaciesTable />
    </PageContainer>
  );
}
