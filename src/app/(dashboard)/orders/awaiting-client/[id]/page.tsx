"use client";

import { use } from "react";
import { Loader2 } from "lucide-react";
import { PageContainer } from "@/components/layout";
import {
  useOrder,
  OrderDetailHeader,
  OrderInfo,
  OrderItemsList,
  OrderActions,
} from "@/features/orders";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function AwaitingClientOrderPage({ params }: PageProps) {
  const { id } = use(params);
  const { data: order, isLoading, error } = useOrder(id);

  if (isLoading) {
    return (
      <PageContainer className="flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </PageContainer>
    );
  }

  if (error || !order) {
    return (
      <PageContainer>
        <div className="text-center">
          <h2 className="text-xl font-semibold">Заказ не найден</h2>
          <p className="text-muted-foreground">
            Заказ #{id} не существует или был удалён
          </p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="space-y-6">
        <OrderDetailHeader order={order} />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <OrderInfo order={order} />
            <OrderItemsList items={order.items || []} totalAmount={order.amountWithMarkup} />
          </div>
          <div>
            <OrderActions order={order} />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
