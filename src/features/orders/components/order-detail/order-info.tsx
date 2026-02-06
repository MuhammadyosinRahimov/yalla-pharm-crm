"use client";

import { Phone, MapPin, User, Calendar, Clock, StickyNote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateTime, formatPhone } from "@/lib/utils";
import type { Order } from "../../types/order.types";

interface OrderInfoProps {
  order: Order;
}

export function OrderInfo({ order }: OrderInfoProps) {
  const clientName = order.client?.fullName || "Без имени";
  const clientPhone = order.client?.phoneNumber || "";
  const clientAddress = order.client?.street;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Информация о заказе</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Customer info */}
          <div className="space-y-3">
            <h4 className="font-medium text-muted-foreground">Клиент</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{clientName}</span>
              </div>
              {clientPhone && (
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={`tel:${clientPhone}`}
                    className="text-primary hover:underline"
                  >
                    {formatPhone(clientPhone)}
                  </a>
                </div>
              )}
              {clientAddress && (
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span>{clientAddress}</span>
                </div>
              )}
            </div>
          </div>

          {/* Order info */}
          <div className="space-y-3">
            <h4 className="font-medium text-muted-foreground">Заказ</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Создан: {formatDateTime(order.orderHistory?.createdAt)}</span>
              </div>
              {order.operator && (
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>Оператор: {order.operator}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Notes */}
        {order.comment && (
          <div className="space-y-2 border-t pt-4">
            <h4 className="flex items-center gap-2 font-medium text-muted-foreground">
              <StickyNote className="h-4 w-4" />
              Комментарий
            </h4>
            <p className="text-sm whitespace-pre-wrap">{order.comment}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
