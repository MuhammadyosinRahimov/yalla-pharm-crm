"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Phone, MapPin, User, Calendar, MessageSquare, ShoppingBag } from "lucide-react";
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
import { useClient } from "@/features/clients/hooks/use-clients";
import { useClientOrders } from "@/features/orders/hooks/use-orders";
import { OrderState } from "@/types/api.types";
import {
  GenderLabels,
  LanguageLabels,
  FamilyStatusLabels,
  EconomicStandingLabels,
  TypeOfClientLabels,
  ContactTypeLabels,
} from "@/constants/enums";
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

export default function ClientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: client, isLoading, error } = useClient(id);
  const { data: orders, isLoading: ordersLoading } = useClientOrders(id);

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

  if (error || !client) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-lg text-muted-foreground">Клиент не найден</p>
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
        title={client.fullName}
        description={`ID: ${client.id}`}
      >
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Назад
          </Button>
        </div>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Контактная информация
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Телефон</p>
                <p className="font-medium">{client.phoneNumber}</p>
              </div>
            </div>

            {client.street && (
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Адрес</p>
                  <p className="font-medium">{client.street}</p>
                  {client.landmark && (
                    <p className="text-sm text-muted-foreground">{client.landmark}</p>
                  )}
                </div>
              </div>
            )}

            {client.socialUsername && (
              <div className="flex items-center gap-3">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Социальные сети</p>
                  <p className="font-medium">{client.socialUsername}</p>
                </div>
              </div>
            )}

            {client.age && (
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Возраст</p>
                  <p className="font-medium">{client.age} лет</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Личные данные</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-muted-foreground">Пол</dt>
                <dd className="font-medium">{getEnumLabel(client.gender, GenderLabels)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Язык</dt>
                <dd className="font-medium">{getEnumLabel(client.language, LanguageLabels)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Семейное положение</dt>
                <dd className="font-medium">{getEnumLabel(client.familyStatus, FamilyStatusLabels)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Экон. положение</dt>
                <dd className="font-medium">{getEnumLabel(client.economicStanding, EconomicStandingLabels)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Тип клиента</dt>
                <dd className="font-medium">{getEnumLabel(client.type, TypeOfClientLabels)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Тип контакта</dt>
                <dd className="font-medium">{getEnumLabel(client.contactType, ContactTypeLabels)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* Family Information */}
        <Card>
          <CardHeader>
            <CardTitle>Семья</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-muted-foreground">Есть дети</dt>
                <dd>
                  <Badge variant={client.havingChildren ? "default" : "secondary"}>
                    {client.havingChildren ? "Да" : "Нет"}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Есть пожилые</dt>
                <dd>
                  <Badge variant={client.havingElderly ? "default" : "secondary"}>
                    {client.havingElderly ? "Да" : "Нет"}
                  </Badge>
                </dd>
              </div>
              {client.childrensAge && (
                <div className="col-span-2">
                  <dt className="text-sm text-muted-foreground">Возраст детей</dt>
                  <dd className="font-medium">{client.childrensAge}</dd>
                </div>
              )}
            </dl>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card>
          <CardHeader>
            <CardTitle>Дополнительно</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-4">
              <div>
                <dt className="text-sm text-muted-foreground">Скидка</dt>
                <dd className="font-medium text-lg">{client.discountForClient}%</dd>
              </div>
              {client.takeIntoAccount && (
                <div>
                  <dt className="text-sm text-muted-foreground">Учесть при заказе</dt>
                  <dd className="font-medium">{client.takeIntoAccount}</dd>
                </div>
              )}
              {client.geolocationOfClientAddress && (
                <div>
                  <dt className="text-sm text-muted-foreground">Геолокация</dt>
                  <dd className="font-medium break-all">{client.geolocationOfClientAddress}</dd>
                </div>
              )}
            </dl>
          </CardContent>
        </Card>
      </div>

      {/* Orders History */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            История заказов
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
              У клиента пока нет заказов
            </div>
          )}
        </CardContent>
      </Card>
    </PageContainer>
  );
}
