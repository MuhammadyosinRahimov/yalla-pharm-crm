import { OrderState, type OrderPriority } from "../types/order.types";

export const ORDER_STATE_CONFIG: Record<
  OrderState,
  {
    label: string;
    labelShort: string;
    color: string;
    bgColor: string;
    borderColor: string;
    badgeVariant: string;
  }
> = {
  [OrderState.Undefined]: {
    label: "Не определён",
    labelShort: "Н/Д",
    color: "text-gray-700",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
    badgeVariant: "default",
  },
  [OrderState.Application]: {
    label: "Консультация",
    labelShort: "Консульт.",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    badgeVariant: "consulting",
  },
  [OrderState.InSearch]: {
    label: "В поиске",
    labelShort: "В поиске",
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    badgeVariant: "inSearch",
  },
  [OrderState.WaitingClient]: {
    label: "Ожидание клиента",
    labelShort: "Ожидание",
    color: "text-violet-700",
    bgColor: "bg-violet-50",
    borderColor: "border-violet-200",
    badgeVariant: "awaiting",
  },
  [OrderState.Placement]: {
    label: "Оформление",
    labelShort: "Оформл.",
    color: "text-cyan-700",
    bgColor: "bg-cyan-50",
    borderColor: "border-cyan-200",
    badgeVariant: "placement",
  },
  [OrderState.Placed]: {
    label: "Размещён",
    labelShort: "Размещён",
    color: "text-green-700",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    badgeVariant: "placed",
  },
  [OrderState.ReadyForShipment]: {
    label: "Готов к отправке",
    labelShort: "К отправке",
    color: "text-teal-700",
    bgColor: "bg-teal-50",
    borderColor: "border-teal-200",
    badgeVariant: "readyForShipment",
  },
  [OrderState.AcceptedByCourier]: {
    label: "Принят курьером",
    labelShort: "У курьера",
    color: "text-indigo-700",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    badgeVariant: "acceptedByCourier",
  },
  [OrderState.Received]: {
    label: "Получен",
    labelShort: "Получен",
    color: "text-purple-700",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    badgeVariant: "received",
  },
  [OrderState.OnTheWay]: {
    label: "В пути",
    labelShort: "В пути",
    color: "text-sky-700",
    bgColor: "bg-sky-50",
    borderColor: "border-sky-200",
    badgeVariant: "onTheWay",
  },
  [OrderState.Delivered]: {
    label: "Доставлен",
    labelShort: "Доставл.",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    badgeVariant: "delivered",
  },
  [OrderState.Canceled]: {
    label: "Отменён",
    labelShort: "Отмен.",
    color: "text-gray-700",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
    badgeVariant: "cancelled",
  },
  [OrderState.Returned]: {
    label: "Возврат",
    labelShort: "Возврат",
    color: "text-orange-700",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    badgeVariant: "returned",
  },
  [OrderState.Rejection]: {
    label: "Отклонён",
    labelShort: "Отклон.",
    color: "text-red-700",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    badgeVariant: "rejected",
  },
};

export const ORDER_STATES: OrderState[] = [
  OrderState.Application,
  OrderState.InSearch,
  OrderState.WaitingClient,
  OrderState.Placement,
  OrderState.Placed,
  OrderState.ReadyForShipment,
  OrderState.AcceptedByCourier,
  OrderState.Received,
  OrderState.OnTheWay,
  OrderState.Delivered,
  OrderState.Canceled,
  OrderState.Returned,
  OrderState.Rejection,
];

export const KANBAN_COLUMNS: OrderState[] = [
  OrderState.Application,
  OrderState.InSearch,
  OrderState.WaitingClient,
  OrderState.Placement,
  OrderState.Placed,
];

export const ORDER_PRIORITY_CONFIG: Record<
  OrderPriority,
  {
    label: string;
    color: string;
    bgColor: string;
  }
> = {
  low: {
    label: "Низкий",
    color: "text-gray-600",
    bgColor: "bg-gray-100",
  },
  normal: {
    label: "Обычный",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  high: {
    label: "Высокий",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  urgent: {
    label: "Срочный",
    color: "text-red-600",
    bgColor: "bg-red-100",
  },
};

export const ORDER_PRIORITIES: OrderPriority[] = ["low", "normal", "high", "urgent"];

export function getStateConfig(state: OrderState) {
  return ORDER_STATE_CONFIG[state] || ORDER_STATE_CONFIG[OrderState.Undefined];
}

// Map order state to URL path
export const ORDER_STATE_ROUTES: Record<OrderState, string> = {
  [OrderState.Undefined]: "consulting",
  [OrderState.Application]: "consulting",
  [OrderState.InSearch]: "in-search",
  [OrderState.WaitingClient]: "awaiting-client",
  [OrderState.Placement]: "placement",
  [OrderState.Placed]: "confirmed",
  [OrderState.ReadyForShipment]: "confirmed",
  [OrderState.AcceptedByCourier]: "confirmed",
  [OrderState.Received]: "confirmed",
  [OrderState.OnTheWay]: "confirmed",
  [OrderState.Delivered]: "delivered",
  [OrderState.Canceled]: "cancelled",
  [OrderState.Returned]: "returns",
  [OrderState.Rejection]: "rejected",
};

export function getOrderRoute(state: OrderState, orderId: string): string {
  const route = ORDER_STATE_ROUTES[state] || "consulting";
  return `/orders/${route}/${orderId}`;
}
