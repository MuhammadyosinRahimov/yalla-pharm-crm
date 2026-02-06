"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { productTemplatesService } from "../services/product-templates.service";
import { toast } from "@/hooks/use-toast";
import type {
  ProductTemplateFilters,
  CreateProductTemplatePayload,
  UpdateProductTemplatePayload,
} from "../types/product-template.types";

const templateKeys = {
  all: ["product-templates"] as const,
  lists: () => [...templateKeys.all, "list"] as const,
  list: (filters?: ProductTemplateFilters) => [...templateKeys.lists(), filters] as const,
  details: () => [...templateKeys.all, "detail"] as const,
  detail: (id: string) => [...templateKeys.details(), id] as const,
};

export function useProductTemplates(filters?: ProductTemplateFilters) {
  return useQuery({
    queryKey: templateKeys.list(filters),
    queryFn: () => productTemplatesService.getTemplates(filters),
  });
}

export function useProductTemplate(id: string) {
  return useQuery({
    queryKey: templateKeys.detail(id),
    queryFn: () => productTemplatesService.getTemplateById(id),
    enabled: !!id,
  });
}

export function useCreateProductTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateProductTemplatePayload) =>
      productTemplatesService.createTemplate(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: templateKeys.all });
      toast({
        title: "Шаблон создан",
        description: "Новый шаблон продукта успешно добавлен",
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

export function useUpdateProductTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateProductTemplatePayload) =>
      productTemplatesService.updateTemplate(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: templateKeys.all });
      queryClient.invalidateQueries({ queryKey: templateKeys.detail(variables.id) });
      toast({
        title: "Шаблон обновлён",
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

export function useDeleteProductTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => productTemplatesService.deleteTemplate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: templateKeys.all });
      toast({
        title: "Шаблон удалён",
        description: "Шаблон продукта успешно удалён",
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

export function useUploadProductImage() {
  return useMutation({
    mutationFn: ({ file, productTemplateId }: { file: File; productTemplateId: string }) =>
      productTemplatesService.uploadImage(file, productTemplateId),
    onError: (error: Error) => {
      toast({
        title: "Ошибка загрузки",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
