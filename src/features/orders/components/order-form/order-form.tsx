"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Loader2, Search, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createOrderSchema, type CreateOrderFormValues } from "../../schemas/order.schema";
import { useCreateOrder } from "../../hooks/use-order-mutations";
import { useClients } from "@/features/clients/hooks/use-clients";
import { ClientFormDialog } from "@/features/clients/components/client-form-dialog";
import type { CreateOrderPayload } from "../../types/order.types";

export function OrderForm() {
  const router = useRouter();
  const createOrder = useCreateOrder();
  const [clientSearch, setClientSearch] = useState("");
  const [clientDialogOpen, setClientDialogOpen] = useState(false);

  const { data: clients = [], isLoading: isLoadingClients, refetch: refetchClients } = useClients({
    search: clientSearch || undefined,
    limit: 50,
  });

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateOrderFormValues>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: {
      clientId: "",
      comment: "",
      items: [
        {
          productName: "",
          quantity: 1,
          unit: "шт",
          price: 0,
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const selectedClientId = watch("clientId");
  const selectedClient = clients.find((c) => c.id === selectedClientId);

  const handleClientDialogClose = (open: boolean) => {
    setClientDialogOpen(open);
    if (!open) {
      // Refetch clients after dialog closes (in case a new client was created)
      refetchClients();
    }
  };

  const onSubmit = (data: CreateOrderFormValues) => {
    const payload: CreateOrderPayload = {
      clientId: data.clientId,
      comment: data.comment,
      items: data.items.map((item) => ({
        productName: item.productName,
        quantity: item.quantity,
        unit: item.unit,
        price: item.price,
        pharmacyId: item.pharmacyId,
      })),
    };

    createOrder.mutate(payload, {
      onSuccess: () => {
        router.push("/");
      },
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Client Selection */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Клиент</CardTitle>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setClientDialogOpen(true)}
            >
              <UserPlus className="mr-2 h-4 w-4" />
              Новый клиент
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Поиск клиента</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Введите имя или телефон..."
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Выберите клиента *</Label>
              <Select
                value={selectedClientId}
                onValueChange={(value) => setValue("clientId", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={isLoadingClients ? "Загрузка..." : "Выберите клиента"} />
                </SelectTrigger>
                <SelectContent>
                  {clients.length === 0 && !isLoadingClients && (
                    <div className="p-2 text-sm text-muted-foreground text-center">
                      Клиенты не найдены
                    </div>
                  )}
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.fullName} ({client.phoneNumber})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.clientId && (
                <p className="text-sm text-destructive">
                  {errors.clientId.message}
                </p>
              )}
            </div>

            {selectedClient && (
              <div className="rounded-lg border bg-muted/50 p-4 space-y-1">
                <p className="font-medium">{selectedClient.fullName}</p>
                <p className="text-sm text-muted-foreground">{selectedClient.phoneNumber}</p>
                {selectedClient.street && (
                  <p className="text-sm text-muted-foreground">{selectedClient.street}</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order Items */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Товары</CardTitle>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                append({
                  productName: "",
                  quantity: 1,
                  unit: "шт",
                  price: 0,
                })
              }
            >
              <Plus className="mr-2 h-4 w-4" />
              Добавить товар
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {errors.items?.root && (
              <p className="text-sm text-destructive">
                {errors.items.root.message}
              </p>
            )}

            {fields.map((field, index) => (
              <div
                key={field.id}
                className="grid gap-4 rounded-lg border p-4 sm:grid-cols-5"
              >
                <div className="space-y-2 sm:col-span-2">
                  <Label>Название товара *</Label>
                  <Input
                    placeholder="Название"
                    {...register(`items.${index}.productName` as const)}
                  />
                  {errors.items?.[index]?.productName && (
                    <p className="text-sm text-destructive">
                      {errors.items[index]?.productName?.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Количество</Label>
                  <Input
                    type="number"
                    min={1}
                    {...register(`items.${index}.quantity` as const, {
                      valueAsNumber: true,
                    })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Ед. изм.</Label>
                  <Input
                    placeholder="шт"
                    {...register(`items.${index}.unit` as const)}
                  />
                </div>

                <div className="flex items-end gap-2">
                  <div className="flex-1 space-y-2">
                    <Label>Цена</Label>
                    <Input
                      type="number"
                      min={0}
                      {...register(`items.${index}.price` as const, {
                        valueAsNumber: true,
                      })}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => remove(index)}
                    disabled={fields.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Comment */}
        <Card>
          <CardHeader>
            <CardTitle>Комментарий</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Дополнительная информация о заказе..."
              {...register("comment")}
            />
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
          >
            Отмена
          </Button>
          <Button type="submit" disabled={createOrder.isPending}>
            {createOrder.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Создание...
              </>
            ) : (
              "Создать заказ"
            )}
          </Button>
        </div>
      </form>

      {/* Quick Client Creation Dialog */}
      <ClientFormDialog
        open={clientDialogOpen}
        onOpenChange={handleClientDialogClose}
      />
    </>
  );
}
