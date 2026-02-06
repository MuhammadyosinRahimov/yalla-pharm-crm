"use client";

import { useQuery } from "@tanstack/react-query";
import { ordersService } from "../services/orders.service";
import { queryKeys } from "@/lib/query/query-keys";
import type { OrderFilters, OrderState } from "../types/order.types";

export function useOrders(filters?: OrderFilters) {
  return useQuery({
    queryKey: queryKeys.orders.list(filters as Record<string, unknown>),
    queryFn: () => ordersService.getOrders(filters),
  });
}

export function useOrdersByState(state: OrderState, count: number = 50, search?: string) {
  return useQuery({
    queryKey: queryKeys.orders.byStatus(state),
    queryFn: () => ordersService.getOrdersByState(state, count, search),
  });
}

export function useOrder(id: string, state?: OrderState) {
  return useQuery({
    queryKey: queryKeys.orders.detail(id),
    queryFn: () => ordersService.getOrderById(id, state),
    enabled: !!id,
  });
}

export function usePharmacyOrders(pharmacyId: string) {
  return useQuery({
    queryKey: ["pharmacy-orders", pharmacyId],
    queryFn: () => ordersService.getPharmacyOrders(pharmacyId),
    enabled: !!pharmacyId,
  });
}

export function useClientOrders(clientId: string) {
  return useQuery({
    queryKey: ["client-orders", clientId],
    queryFn: () => ordersService.getClientOrders(clientId),
    enabled: !!clientId,
  });
}
