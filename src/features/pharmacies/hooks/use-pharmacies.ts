"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { pharmaciesService } from "../services/pharmacies.service";
import { toast } from "@/hooks/use-toast";
import type { PharmacyFilters, CreatePharmacyPayload, UpdatePharmacyPayload } from "../types/pharmacy.types";

const pharmaciesKeys = {
  all: ["pharmacies"] as const,
  lists: () => [...pharmaciesKeys.all, "list"] as const,
  list: (filters?: PharmacyFilters) => [...pharmaciesKeys.lists(), filters] as const,
  details: () => [...pharmaciesKeys.all, "detail"] as const,
  detail: (id: string) => [...pharmaciesKeys.details(), id] as const,
};

export function usePharmacies(filters?: PharmacyFilters) {
  return useQuery({
    queryKey: pharmaciesKeys.list(filters),
    queryFn: () => pharmaciesService.getPharmacies(filters),
  });
}

export function usePharmacy(id: string) {
  return useQuery({
    queryKey: pharmaciesKeys.detail(id),
    queryFn: () => pharmaciesService.getPharmacyById(id),
    enabled: !!id,
  });
}

export function useCreatePharmacy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePharmacyPayload) => pharmaciesService.createPharmacy(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pharmaciesKeys.all });
      toast({
        title: "Аптека создана",
        description: "Новая аптека успешно добавлена",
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

export function useUpdatePharmacy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdatePharmacyPayload) => pharmaciesService.updatePharmacy(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: pharmaciesKeys.all });
      queryClient.invalidateQueries({ queryKey: pharmaciesKeys.detail(variables.id) });
      toast({
        title: "Аптека обновлена",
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

export function useDeletePharmacy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => pharmaciesService.deletePharmacy(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pharmaciesKeys.all });
      toast({
        title: "Аптека удалена",
        description: "Аптека успешно удалена",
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
