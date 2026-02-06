import { PageContainer } from "@/components/layout/page-container";
import { ReferenceTable } from "@/features/references";

export default function ReleaseFormsPage() {
  return (
    <PageContainer
      title="Формы выпуска"
      description="Управление формами выпуска"
      breadcrumbs={[
        { label: "Справочники", href: "/references" },
        { label: "Формы выпуска" },
      ]}
    >
      <ReferenceTable type="releaseForms" />
    </PageContainer>
  );
}
