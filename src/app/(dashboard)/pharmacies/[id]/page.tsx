"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Phone, MapPin, Globe, Percent, CreditCard, Building2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageContainer, PageHeader } from "@/components/layout";
import { usePharmacy } from "@/features/pharmacies/hooks/use-pharmacies";
import { usePharmacyOrders } from "@/features/orders/hooks/use-orders";
import { OrderState } from "@/types/api.types";
import { MarkupTypeLabels, PharmacyPayoutMethodLabels } from "@/constants/enums";
import { formatCurrency, formatDate } from "@/lib/utils";

const ORDER_STATE_LABELS: Record<number, string> = {
  [OrderState.Undefined]: "Неопределён",
  [OrderState.Application]: "Консультация",
  [OrderState.InSearch]: "В поиске",
  [OrderState.WaitingClient]: "Ожидание клиента",
  [OrderState.Placement]: "Размещение",
  [OrderState.Placed]: "Размещён",
  [OrderState.ReadyForShipment]: "Готов к отправке",
  [OrderState.AcceptedByCourier]: "Принят курьером",
  [OrderState.Received]: "Получен",
  [OrderState.OnTheWay]: "В пути",
  [OrderState.Delivered]: "Доставлен",
  [OrderState.Canceled]: "Отменён",
  [OrderState.Returned]: "Возвращён",
  [OrderState.Rejection]: "Отклонён",
};

const ORDER_STATE_VARIANTS: Record<number, "default" | "secondary" | "destructive" | "outline"> = {
  [OrderState.Undefined]: "secondary",
  [OrderState.Application]: "outline",
  [OrderState.InSearch]: "outline",
  [OrderState.WaitingClient]: "outline",
  [OrderState.Placement]: "outline",
  [OrderState.Placed]: "default",
  [OrderState.ReadyForShipment]: "default",
  [OrderState.AcceptedByCourier]: "default",
  [OrderState.Received]: "default",
  [OrderState.OnTheWay]: "default",
  [OrderState.Delivered]: "default",
  [OrderState.Canceled]: "destructive",
  [OrderState.Returned]: "destructive",
  [OrderState.Rejection]: "destructive",
};

export default function PharmacyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: pharmacy, isLoading, error } = usePharmacy(id);
  const { data: orders, isLoading: ordersLoading } = usePharmacyOrders(id);

  if (isLoading) {
    return (
      <PageContainer>
        <div className="space-y-6">
          <Skeleton className="h-10 w-48" />
          <div className="grid gap-6 md:grid-cols-2">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        </div>
      </PageContainer>
    );
  }

  if (error || !pharmacy) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-lg text-muted-foreground">Аптека не найдена</p>
          <Button variant="outline" className="mt-4" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Назад
          </Button>
        </div>
      </PageContainer>
    );
  }

  const getEnumLabel = (value: number | string | undefined, labels: Record<number, string>) => {
    if (value === undefined || value === null) return "—";
    const numValue = typeof value === "string" ? parseInt(value, 10) : value;
    return labels[numValue] || "—";
  };

  return (
    <PageContainer>
      <PageHeader
        title={pharmacy.name || "Без названия"}
        description={`ID: ${pharmacy.id}`}
      >
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Назад
          </Button>
        </div>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Location Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Расположение
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {pharmacy.address && (
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Адрес</p>
                  <p className="font-medium">{pharmacy.address}</p>
                  {pharmacy.landmark && (
                    <p className="text-sm text-muted-foreground mt-1">{pharmacy.landmark}</p>
                  )}
                </div>
              </div>
            )}

            {pharmacy.country && (
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Страна</p>
                  <p className="font-medium">{pharmacy.country}</p>
                </div>
              </div>
            )}

            {pharmacy.contact && (
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Контакт</p>
                  <p className="font-medium">{pharmacy.contact}</p>
                </div>
              </div>
            )}

            {pharmacy.geolocationLink && (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Геолокация</p>
                <a
                  href={pharmacy.geolocationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-sm break-all"
                >
                  {pharmacy.geolocationLink}
                </a>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Financial Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Percent className="h-5 w-5" />
              Финансовые условия
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Наценка</p>
              <p className="text-2xl font-bold">{pharmacy.markup ?? 0}%</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Тип наценки</p>
              <p className="font-medium">{getEnumLabel(pharmacy.markupType, MarkupTypeLabels)}</p>
            </div>

            <div className="flex items-center gap-3">
              <CreditCard className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Способ выплаты</p>
                <p className="font-medium">{getEnumLabel(pharmacy.payoutMethod, PharmacyPayoutMethodLabels)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Status Information */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Статус</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Обязательная</p>
                <Badge variant={pharmacy.isRequired ? "default" : "secondary"}>
                  {pharmacy.isRequired ? "Да" : "Нет"}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">За рубежом</p>
                <Badge variant={pharmacy.isAbroad ? "default" : "secondary"}>
                  {pharmacy.isAbroad ? "Да" : "Нет"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders History */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Заказы аптеки
          </CardTitle>
        </CardHeader>
        <CardContent>
          {ordersLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : orders && orders.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Номер заказа</TableHead>
                  <TableHead>Клиент</TableHead>
                  <TableHead>Дата</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="text-right">Сумма</TableHead>
                  <TableHead className="w-[100px]">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">
                      {order.orderNumber || `#${order.id.slice(0, 8)}`}
                    </TableCell>
                    <TableCell>
                      {order.client?.fullName || "—"}
                    </TableCell>
                    <TableCell>{formatDate(order.orderHistory?.createdAt)}</TableCell>
                    <TableCell>
                      <Badge variant={ORDER_STATE_VARIANTS[order.orderHistory?.state] || "secondary"}>
                        {ORDER_STATE_LABELS[order.orderHistory?.state] || "Неизвестно"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(order.amountWithMarkup || 0)}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/orders/consulting/${order.id}`}>
                          Открыть
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              У аптеки пока нет заказов
            </div>
          )}
        </CardContent>
      </Card>
    </PageContainer>
  );
}
