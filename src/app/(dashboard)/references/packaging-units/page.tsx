import { PageContainer } from "@/components/layout/page-container";
import { ReferenceTable } from "@/features/references";

export default function PackagingUnitsPage() {
  return (
    <PageContainer
      title="Единицы упаковки"
      description="Управление единицами упаковки"
      breadcrumbs={[
        { label: "Справочники", href: "/references" },
        { label: "Единицы упаковки" },
      ]}
    >
      <ReferenceTable type="packagingUnits" />
    </PageContainer>
  );
}
