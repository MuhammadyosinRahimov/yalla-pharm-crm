import { PageContainer } from "@/components/layout/page-container";
import { ClientsTable } from "@/features/clients";

export default function ClientsPage() {
  return (
    <PageContainer
      title="Клиенты"
      description="Управление клиентами"
    >
      <ClientsTable />
    </PageContainer>
  );
}
