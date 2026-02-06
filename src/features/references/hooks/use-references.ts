"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getReferenceService } from "../services/references.service";
import { toast } from "@/hooks/use-toast";
import type { CreateReferencePayload, UpdateReferencePayload, ReferenceType } from "../types/reference.types";
import { REFERENCE_CONFIG } from "../types/reference.types";

const referenceKeys = {
  all: (type: ReferenceType) => ["references", type] as const,
  list: (type: ReferenceType) => [...referenceKeys.all(type), "list"] as const,
  detail: (type: ReferenceType, id: string) => [...referenceKeys.all(type), "detail", id] as const,
};

export function useReferenceItems(type: ReferenceType) {
  const service = getReferenceService(type);

  return useQuery({
    queryKey: referenceKeys.list(type),
    queryFn: () => service.getAll(),
  });
}

export function useCreateReferenceItem(type: ReferenceType) {
  const queryClient = useQueryClient();
  const service = getReferenceService(type);
  const config = REFERENCE_CONFIG[type];

  return useMutation({
    mutationFn: (payload: CreateReferencePayload) => service.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: referenceKeys.all(type) });
      toast({
        title: `${config.title} создан`,
        description: "Запись успешно добавлена",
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

export function useUpdateReferenceItem(type: ReferenceType) {
  const queryClient = useQueryClient();
  const service = getReferenceService(type);
  const config = REFERENCE_CONFIG[type];

  return useMutation({
    mutationFn: (payload: UpdateReferencePayload) => service.update(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: referenceKeys.all(type) });
      queryClient.invalidateQueries({ queryKey: referenceKeys.detail(type, variables.id) });
      toast({
        title: `${config.title} обновлён`,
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

export function useDeleteReferenceItem(type: ReferenceType) {
  const queryClient = useQueryClient();
  const service = getReferenceService(type);
  const config = REFERENCE_CONFIG[type];

  return useMutation({
    mutationFn: (id: string) => service.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: referenceKeys.all(type) });
      toast({
        title: `${config.title} удалён`,
        description: "Запись успешно удалена",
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

// Convenience hooks for specific reference types
export const usePackagingTypes = () => useReferenceItems("packagingTypes");
export const usePackagingUnits = () => useReferenceItems("packagingUnits");
export const usePaymentMethods = () => useReferenceItems("paymentMethods");
export const useReleaseForms = () => useReferenceItems("releaseForms");
export const useCategories = () => useReferenceItems("categories");
export const useForWhom = () => useReferenceItems("forWhom");
export const useApplicationMethods = () => useReferenceItems("applicationMethods");
export const useOrgansAndSystems = () => useReferenceItems("organsAndSystems");
export const usePackagingMaterials = () => useReferenceItems("packagingMaterials");
export const usePreparationColors = () => useReferenceItems("preparationColors");
export const usePreparationMaterials = () => useReferenceItems("preparationMaterials");
export const useScopeOfApplications = () => useReferenceItems("scopeOfApplications");
export const useTimeOfApplications = () => useReferenceItems("timeOfApplications");
