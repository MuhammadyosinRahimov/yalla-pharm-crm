import { PageContainer, PageHeader } from "@/components/layout";
import { OrderForm } from "@/features/orders/components/order-form";

export default function NewOrderPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Новый заказ"
        description="Создайте новый заказ для клиента"
      />
      <OrderForm />
    </PageContainer>
  );
}
