import { PageContainer } from "@/components/layout/page-container";
import { ProductTemplatesTable } from "@/features/product-templates";

export default function ProductTemplatesPage() {
  return (
    <PageContainer
      title="Шаблоны продуктов"
      description="Управление шаблонами продуктов"
    >
      <ProductTemplatesTable />
    </PageContainer>
  );
}
