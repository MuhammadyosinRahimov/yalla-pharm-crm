import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/query-keys";
import { unitsService } from "../services/units.service";
import type { Unit, CreateUnitDto, UpdateUnitDto } from "../types/unit.types";
import { toast } from "@/hooks/use-toast";

/**
 * Hook to fetch all units
 */
export function useUnits(
  options?: Omit<UseQueryOptions<Unit[], Error>, "queryKey" | "queryFn">
) {
  return useQuery({
    queryKey: queryKeys.units.list(),
    queryFn: () => unitsService.getAll(),
    ...options,
  });
}

/**
 * Hook to fetch a single unit by ID
 */
export function useUnit(
  id: number,
  options?: Omit<UseQueryOptions<Unit, Error>, "queryKey" | "queryFn">
) {
  return useQuery({
    queryKey: queryKeys.units.detail(id),
    queryFn: () => unitsService.getById(id),
    enabled: !!id,
    ...options,
  });
}

/**
 * Hook to create a new unit
 */
export function useCreateUnit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateUnitDto) => unitsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.units.all });
      toast({
        title: "Единица создана",
        description: "Новая единица измерения успешно создана",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message || "Не удалось создать единицу измерения",
        variant: "destructive",
      });
    },
  });
}

/**
 * Hook to update an existing unit
 */
export function useUpdateUnit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateUnitDto) => unitsService.update(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.units.all });
      queryClient.invalidateQueries({
        queryKey: queryKeys.units.detail(variables.id),
      });
      toast({
        title: "Единица обновлена",
        description: "Единица измерения успешно обновлена",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message || "Не удалось обновить единицу измерения",
        variant: "destructive",
      });
    },
  });
}

/**
 * Hook to delete a unit
 */
export function useDeleteUnit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => unitsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.units.all });
      toast({
        title: "Единица удалена",
        description: "Единица измерения успешно удалена",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message || "Не удалось удалить единицу измерения",
        variant: "destructive",
      });
    },
  });
}
