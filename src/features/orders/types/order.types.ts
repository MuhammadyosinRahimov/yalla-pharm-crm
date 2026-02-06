import { OrderState } from "@/types/api.types";
import type { Client, User } from "@/types/api.types";

export { OrderState };

export interface OrderHistory {
  id: string;
  orderId: string;
  state: OrderState;
  pastState: OrderState;
  createdAt: string;
  requestDate?: string;
  orderDate?: string;
  deliveredTime?: string;
  paymentMethod?: number;
  paymentStatus?: number;
}

export interface Order {
  id: string;
  orderNumber?: string;
  client?: Client;
  clientId?: string;
  orderHistory: OrderHistory;
  pharmacyOrders?: PharmacyOrder[];
  items?: OrderItem[];
  comment?: string;
  courier?: string;
  operator?: string;
  amountWithMarkup: number;
  amountWithoutMarkup: number;
  amountWithDelivery: number;
  amountWithDiscount: number;
  discount: number;
  prepayment: number;
  remainingPayment: number;
  deliveryType?: number;
  comesFrom?: number;
  type?: number;
  notes?: string;
  assignedTo?: string;
  assignedUser?: User;
  createdAt?: string;
  updatedAt?: string;
}

export interface PharmacyOrder {
  id: string;
  orderId: string;
  pharmacyId: string;
  pharmacy: {
    id: string;
    name: string;
  };
  productsHistories: ProductHistory[];
}

export interface ProductHistory {
  id: string;
  productId: string;
  product: {
    id: string;
    name: string;
    priceWithMarkup: number;
    priceWithoutMarkup: number;
  };
  count: number;
  amountWithMarkup: number;
  amountWithoutMarkup: number;
  isReturned: boolean;
  returnedCount: number;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unit: string;
  price: number;
  pharmacy?: string;
  pharmacyId?: string;
}

export type OrderPriority = "low" | "normal" | "high" | "urgent";

export interface CreateOrderPayload {
  clientId: string;
  comment?: string;
  items: CreateOrderItemPayload[];
}

export interface CreateOrderItemPayload {
  productName: string;
  quantity: number;
  unit: string;
  price: number;
  pharmacyId?: string;
}

export interface UpdateOrderPayload {
  id: string;
  clientId?: string;
  items?: CreateOrderItemPayload[];
  notes?: string;
  assignedTo?: string;
}

export interface UpdateOrderStatePayload {
  orderId: string;
  state: OrderState;
  notes?: string;
}

export interface OrderFilters {
  state?: OrderState;
  priority?: OrderPriority;
  search?: string;
  assignedTo?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
}
