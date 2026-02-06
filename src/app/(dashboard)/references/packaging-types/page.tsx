import { PageContainer } from "@/components/layout/page-container";
import { ReferenceTable } from "@/features/references";

export default function PackagingTypesPage() {
  return (
    <PageContainer
      title="Типы упаковки"
      description="Управление типами упаковки"
      breadcrumbs={[
        { label: "Справочники", href: "/references" },
        { label: "Типы упаковки" },
      ]}
    >
      <ReferenceTable type="packagingTypes" />
    </PageContainer>
  );
}
