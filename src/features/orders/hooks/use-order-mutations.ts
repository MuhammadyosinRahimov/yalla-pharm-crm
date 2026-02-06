"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ordersService } from "../services/orders.service";
import { queryKeys } from "@/lib/query/query-keys";
import { toast } from "@/hooks/use-toast";
import type {
  CreateOrderPayload,
  UpdateOrderStatePayload,
} from "../types/order.types";

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateOrderPayload) =>
      ordersService.createOrder(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      toast({
        title: "Заказ создан",
        description: "Новый заказ успешно добавлен",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка создания",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateOrderState() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateOrderStatePayload) =>
      ordersService.updateOrderState(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.detail(variables.orderId) });
      toast({
        title: "Статус обновлён",
        description: "Статус заказа изменён",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка обновления статуса",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useMoveToInSearch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ordersService.moveToInSearch(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      toast({
        title: "Заказ перемещён",
        description: "Заказ переведён в статус 'В поиске'",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useMoveToWaitingClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ordersService.moveToWaitingClient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      toast({
        title: "Заказ перемещён",
        description: "Заказ переведён в статус 'Ожидание клиента'",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useMoveToPlacement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ordersService.moveToPlacement(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      toast({
        title: "Заказ перемещён",
        description: "Заказ переведён в статус 'Оформление'",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useMoveToDelivered() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ordersService.moveToDelivered(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      toast({
        title: "Заказ доставлен",
        description: "Заказ переведён в статус 'Доставлен'",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useMoveToCancellation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ordersService.moveToCancellation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      toast({
        title: "Заказ отменён",
        description: "Заказ переведён в статус 'Отменён'",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useMoveToRejection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ordersService.moveToRejection(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      toast({
        title: "Заказ отклонён",
        description: "Заказ переведён в статус 'Отклонён'",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useDeleteOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ordersService.deleteOrder(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      toast({
        title: "Заказ удалён",
        description: "Заказ успешно удалён",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка удаления",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
