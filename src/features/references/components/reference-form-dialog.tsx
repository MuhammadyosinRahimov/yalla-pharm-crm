"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
import { useCreateReferenceItem, useUpdateReferenceItem } from "../hooks/use-references";
import type { ReferenceItem, ReferenceType } from "../types/reference.types";
import { REFERENCE_CONFIG } from "../types/reference.types";

const referenceSchema = z.object({
  name: z.string().min(1, "Название обязательно"),
});

type ReferenceFormValues = z.infer<typeof referenceSchema>;

interface ReferenceFormDialogProps {
  type: ReferenceType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: ReferenceItem;
}

export function ReferenceFormDialog({ type, open, onOpenChange, item }: ReferenceFormDialogProps) {
  const config = REFERENCE_CONFIG[type];
  const createItem = useCreateReferenceItem(type);
  const updateItem = useUpdateReferenceItem(type);
  const isEditing = !!item;

  const form = useForm<ReferenceFormValues>({
    resolver: zodResolver(referenceSchema),
    defaultValues: {
      name: "",
    },
  });

  useEffect(() => {
    if (item) {
      form.reset({ name: item.name });
    } else {
      form.reset({ name: "" });
    }
  }, [item, form]);

  const onSubmit = async (values: ReferenceFormValues) => {
    try {
      if (isEditing) {
        await updateItem.mutateAsync({ id: item.id, name: values.name });
      } else {
        await createItem.mutateAsync(values);
      }
      onOpenChange(false);
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? `Редактировать ${config.title.toLowerCase()}` : `Добавить ${config.title.toLowerCase()}`}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Название *</FormLabel>
                  <FormControl>
                    <Input placeholder="Введите название" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Отмена
              </Button>
              <Button
                type="submit"
                disabled={createItem.isPending || updateItem.isPending}
              >
                {isEditing ? "Сохранить" : "Создать"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
