import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type {
  Order,
  CreateOrderPayload,
  UpdateOrderStatePayload,
  OrderFilters,
  OrderState,
} from "../types/order.types";

export const ordersService = {
  async getOrders(filters?: OrderFilters): Promise<Order[]> {
    const params = new URLSearchParams();

    if (filters?.state !== undefined) {
      params.append("state", String(filters.state));
    }
    if (filters?.priority) {
      params.append("priority", filters.priority);
    }
    if (filters?.search) {
      params.append("search", filters.search);
    }
    if (filters?.assignedTo) {
      params.append("assignedTo", filters.assignedTo);
    }
    if (filters?.dateFrom) {
      params.append("dateFrom", filters.dateFrom);
    }
    if (filters?.dateTo) {
      params.append("dateTo", filters.dateTo);
    }
    if (filters?.page) {
      params.append("page", String(filters.page));
    }
    if (filters?.limit) {
      params.append("limit", String(filters.limit));
    }

    const query = params.toString();
    const url = query ? `${endpoints.orders.list}?${query}` : endpoints.orders.list;

    return apiClient.get<Order[]>(url);
  },

  async getOrdersByState(state: OrderState, count: number = 50, search?: string): Promise<Order[]> {
    return apiClient.get<Order[]>(endpoints.orders.byState(state, count, search));
  },

  async getOrderById(id: string, state?: OrderState): Promise<Order> {
    return apiClient.get<Order>(endpoints.orders.byId(id, state));
  },

  async createOrder(payload: CreateOrderPayload): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.consulting, payload);
  },

  // Status transition methods
  async moveToInSearch(id: string): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.inSearch(id));
  },

  async moveToWaitingClient(id: string): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.waitingClient(id));
  },

  async moveToPlacement(id: string): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.placement(id));
  },

  async moveToDelivered(id: string): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.delivered(id));
  },

  async moveToCancellation(id: string): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.cancellation(id));
  },

  async moveToRejection(id: string): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.rejection(id));
  },

  async returnFromRejection(id: string): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.returnFromRejection(id));
  },

  async returnProducts(id: string): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.returnProducts(id));
  },

  async updateOrderState(payload: UpdateOrderStatePayload): Promise<Order> {
    return apiClient.post<Order>(endpoints.orders.updateState, payload);
  },

  async deleteOrder(id: string): Promise<void> {
    return apiClient.delete(endpoints.orders.delete(id));
  },

  async getPharmacyOrders(pharmacyId: string): Promise<Order[]> {
    return apiClient.get<Order[]>(endpoints.orders.pharmacyOrders(pharmacyId));
  },

  async getOrderByNumber(orderNumber: string): Promise<Order> {
    return apiClient.get<Order>(endpoints.orders.orderNumber(orderNumber));
  },

  async getClientOrders(clientId: string): Promise<Order[]> {
    return apiClient.get<Order[]>(endpoints.orders.byClientId(clientId));
  },
};
