"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { clientsService } from "../services/clients.service";
import { toast } from "@/hooks/use-toast";
import type { ClientFilters, CreateClientPayload, UpdateClientPayload } from "../types/client.types";

const clientsKeys = {
  all: ["clients"] as const,
  lists: () => [...clientsKeys.all, "list"] as const,
  list: (filters?: ClientFilters) => [...clientsKeys.lists(), filters] as const,
  details: () => [...clientsKeys.all, "detail"] as const,
  detail: (id: string) => [...clientsKeys.details(), id] as const,
};

export function useClients(filters?: ClientFilters) {
  return useQuery({
    queryKey: clientsKeys.list(filters),
    queryFn: () => clientsService.getClients(filters),
  });
}

export function useClient(id: string) {
  return useQuery({
    queryKey: clientsKeys.detail(id),
    queryFn: () => clientsService.getClientById(id),
    enabled: !!id,
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateClientPayload) => clientsService.createClient(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: clientsKeys.all });
      toast({
        title: "Клиент создан",
        description: "Новый клиент успешно добавлен",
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

export function useUpdateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateClientPayload) => clientsService.updateClient(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: clientsKeys.all });
      queryClient.invalidateQueries({ queryKey: clientsKeys.detail(variables.id) });
      toast({
        title: "Клиент обновлён",
        description: "Изменения сохранены",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка обновления",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useDeleteClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => clientsService.deleteClient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: clientsKeys.all });
      toast({
        title: "Клиент удалён",
        description: "Клиент успешно удалён",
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
