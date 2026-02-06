"use client";

import { useState } from "react";
import { ArrowRight, Check, X, RotateCcw, Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { Order } from "../../types/order.types";
import { OrderState } from "../../types/order.types";
import { ORDER_STATE_CONFIG, ORDER_STATES } from "../../constants/order-status";
import { useUpdateOrderState } from "../../hooks/use-order-mutations";

interface OrderActionsProps {
  order: Order;
}

const stateActions: Record<
  OrderState,
  { next: OrderState | null; label: string; icon: React.ReactNode }[]
> = {
  [OrderState.Undefined]: [],
  [OrderState.Application]: [
    { next: OrderState.InSearch, label: "В поиск", icon: <ArrowRight className="h-4 w-4" /> },
    { next: OrderState.Rejection, label: "Отклонить", icon: <X className="h-4 w-4" /> },
  ],
  [OrderState.InSearch]: [
    { next: OrderState.WaitingClient, label: "Ждать клиента", icon: <ArrowRight className="h-4 w-4" /> },
    { next: OrderState.Rejection, label: "Отклонить", icon: <X className="h-4 w-4" /> },
  ],
  [OrderState.WaitingClient]: [
    { next: OrderState.Placement, label: "Оформить", icon: <ArrowRight className="h-4 w-4" /> },
    { next: OrderState.Canceled, label: "Отменить", icon: <Ban className="h-4 w-4" /> },
  ],
  [OrderState.Placement]: [
    { next: OrderState.Placed, label: "Разместить", icon: <Check className="h-4 w-4" /> },
    { next: OrderState.Canceled, label: "Отменить", icon: <Ban className="h-4 w-4" /> },
  ],
  [OrderState.Placed]: [
    { next: OrderState.ReadyForShipment, label: "Готов к отправке", icon: <ArrowRight className="h-4 w-4" /> },
    { next: OrderState.Canceled, label: "Отменить", icon: <Ban className="h-4 w-4" /> },
  ],
  [OrderState.ReadyForShipment]: [
    { next: OrderState.AcceptedByCourier, label: "Принят курьером", icon: <ArrowRight className="h-4 w-4" /> },
  ],
  [OrderState.AcceptedByCourier]: [
    { next: OrderState.OnTheWay, label: "В пути", icon: <ArrowRight className="h-4 w-4" /> },
  ],
  [OrderState.Received]: [
    { next: OrderState.OnTheWay, label: "В пути", icon: <ArrowRight className="h-4 w-4" /> },
  ],
  [OrderState.OnTheWay]: [
    { next: OrderState.Delivered, label: "Доставлено", icon: <Check className="h-4 w-4" /> },
    { next: OrderState.Returned, label: "Возврат", icon: <RotateCcw className="h-4 w-4" /> },
  ],
  [OrderState.Delivered]: [],
  [OrderState.Canceled]: [],
  [OrderState.Returned]: [],
  [OrderState.Rejection]: [],
};

export function OrderActions({ order }: OrderActionsProps) {
  const [selectedState, setSelectedState] = useState<OrderState | null>(null);
  const [notes, setNotes] = useState("");
  const updateState = useUpdateOrderState();

  const orderState = order.orderHistory?.state ?? OrderState.Undefined;
  const actions = stateActions[orderState] || [];

  const handleQuickAction = (newState: OrderState) => {
    updateState.mutate({ orderId: order.id, state: newState });
  };

  const handleCustomStateChange = () => {
    if (selectedState !== null) {
      updateState.mutate({
        orderId: order.id,
        state: selectedState,
        notes: notes || undefined,
      });
      setSelectedState(null);
      setNotes("");
    }
  };

  const isDestructiveState = (state: OrderState) => {
    return state === OrderState.Rejection || state === OrderState.Canceled;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Действия</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Quick actions */}
        {actions.length > 0 && (
          <div className="space-y-2">
            <Label>Быстрые действия</Label>
            <div className="flex flex-wrap gap-2">
              {actions.map((action) => (
                <Button
                  key={action.next}
                  variant={
                    action.next !== null && isDestructiveState(action.next)
                      ? "destructive"
                      : "default"
                  }
                  size="sm"
                  onClick={() => action.next !== null && handleQuickAction(action.next)}
                  disabled={updateState.isPending}
                >
                  {action.icon}
                  <span className="ml-2">{action.label}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Custom state change */}
        <div className="space-y-2">
          <Label>Изменить статус вручную</Label>
          <Select
            value={selectedState !== null ? String(selectedState) : ""}
            onValueChange={(value) => setSelectedState(Number(value) as OrderState)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Выберите статус" />
            </SelectTrigger>
            <SelectContent>
              {ORDER_STATES.filter((s) => s !== orderState).map((state) => (
                <SelectItem key={state} value={String(state)}>
                  {ORDER_STATE_CONFIG[state].label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Примечание (опционально)</Label>
          <Textarea
            placeholder="Добавьте примечание к изменению статуса..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <Button
          onClick={handleCustomStateChange}
          disabled={selectedState === null || updateState.isPending}
          className="w-full"
        >
          Изменить статус
        </Button>
      </CardContent>
    </Card>
  );
}
