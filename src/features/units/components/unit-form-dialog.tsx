"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import type { Unit, UnitFormData } from "../types/unit.types";
import { useCreateUnit, useUpdateUnit } from "../hooks/use-units";

// Validation schema
const unitFormSchema = z.object({
  name: z
    .string()
    .min(1, "Сокращение обязательно")
    .max(10, "Максимум 10 символов"),
  fullName: z
    .string()
    .min(1, "Полное название обязательно")
    .max(100, "Максимум 100 символов"),
});

interface UnitFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  unit?: Unit | null;
}

export function UnitFormDialog({
  open,
  onOpenChange,
  unit,
}: UnitFormDialogProps) {
  const isEditing = !!unit;
  const createMutation = useCreateUnit();
  const updateMutation = useUpdateUnit();

  const form = useForm<UnitFormData>({
    resolver: zodResolver(unitFormSchema),
    defaultValues: {
      name: "",
      fullName: "",
    },
  });

  // Reset form when dialog opens/closes or unit changes
  useEffect(() => {
    if (open) {
      if (unit) {
        form.reset({
          name: unit.name,
          fullName: unit.fullName,
        });
      } else {
        form.reset({
          name: "",
          fullName: "",
        });
      }
    }
  }, [open, unit, form]);

  const onSubmit = async (data: UnitFormData) => {
    try {
      if (isEditing && unit) {
        await updateMutation.mutateAsync({
          id: unit.id,
          ...data,
        });
      } else {
        await createMutation.mutateAsync(data);
      }
      onOpenChange(false);
      form.reset();
    } catch {
      // Error is handled by the mutation hooks
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Редактировать единицу" : "Новая единица измерения"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Сокращение *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="шт"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Полное название *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Штука"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                Отмена
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isEditing ? "Сохранить" : "Создать"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
