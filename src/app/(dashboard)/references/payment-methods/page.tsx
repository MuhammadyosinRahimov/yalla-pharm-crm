import { PageContainer } from "@/components/layout/page-container";
import { ReferenceTable } from "@/features/references";

export default function PaymentMethodsPage() {
  return (
    <PageContainer
      title="Способы оплаты"
      description="Управление способами оплаты"
      breadcrumbs={[
        { label: "Справочники", href: "/references" },
        { label: "Способы оплаты" },
      ]}
    >
      <ReferenceTable type="paymentMethods" />
    </PageContainer>
  );
}
