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
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MarkupType,
  MarkupTypeLabels,
  PharmacyPayoutMethod,
  PharmacyPayoutMethodLabels,
  getEnumOptions,
} from "@/constants/enums";
import { useCreatePharmacy, useUpdatePharmacy } from "../hooks/use-pharmacies";
import type { Pharmacy } from "../types/pharmacy.types";

const pharmacySchema = z.object({
  name: z.string().min(1, "Название обязательно"),
  address: z.string().optional(),
  landmark: z.string().optional(),
  contact: z.string().optional(),
  geolocationLink: z.string().optional(),
  country: z.string().optional(),
  markup: z.coerce.number().optional(),
  markupType: z.coerce.number().optional(),
  isRequired: z.boolean().default(false),
  isAbroad: z.boolean().default(false),
  payoutMethod: z.coerce.number().optional(),
});

type PharmacyFormValues = z.infer<typeof pharmacySchema>;

interface PharmacyFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pharmacy?: Pharmacy;
}

export function PharmacyFormDialog({ open, onOpenChange, pharmacy }: PharmacyFormDialogProps) {
  const createPharmacy = useCreatePharmacy();
  const updatePharmacy = useUpdatePharmacy();
  const isEditing = !!pharmacy;

  const form = useForm<PharmacyFormValues>({
    resolver: zodResolver(pharmacySchema) as never,
    defaultValues: {
      name: "",
      address: "",
      landmark: "",
      contact: "",
      geolocationLink: "",
      country: "",
      markup: undefined,
      markupType: undefined,
      isRequired: false,
      isAbroad: false,
      payoutMethod: undefined,
    },
  });

  useEffect(() => {
    if (pharmacy) {
      form.reset({
        name: pharmacy.name || "",
        address: pharmacy.address || "",
        landmark: pharmacy.landmark || "",
        contact: pharmacy.contact || "",
        geolocationLink: pharmacy.geolocationLink || "",
        country: pharmacy.country || "",
        markup: pharmacy.markup,
        markupType: pharmacy.markupType,
        isRequired: pharmacy.isRequired,
        isAbroad: pharmacy.isAbroad,
        payoutMethod: pharmacy.payoutMethod,
      });
    } else {
      form.reset({
        name: "",
        address: "",
        landmark: "",
        contact: "",
        geolocationLink: "",
        country: "",
        markup: undefined,
        markupType: undefined,
        isRequired: false,
        isAbroad: false,
        payoutMethod: undefined,
      });
    }
  }, [pharmacy, form]);

  const onSubmit = async (values: PharmacyFormValues) => {
    try {
      if (isEditing) {
        await updatePharmacy.mutateAsync({ id: pharmacy.id, ...values });
      } else {
        await createPharmacy.mutateAsync(values);
      }
      onOpenChange(false);
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Редактировать аптеку" : "Добавить аптеку"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Название *</FormLabel>
                    <FormControl>
                      <Input placeholder="Аптека №1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Контакт</FormLabel>
                    <FormControl>
                      <Input placeholder="+7 999 999 99 99" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <FormLabel>Адрес</FormLabel>
                    <FormControl>
                      <Input placeholder="ул. Примерная, д. 1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="landmark"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ориентир</FormLabel>
                    <FormControl>
                      <Input placeholder="Рядом с метро" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="geolocationLink"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Геолокация</FormLabel>
                    <FormControl>
                      <Input placeholder="https://maps.google.com/..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Страна</FormLabel>
                    <FormControl>
                      <Input placeholder="Россия" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="markup"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Наценка (%)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="10" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="markupType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Тип наценки</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите тип наценки" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEnumOptions(MarkupType, MarkupTypeLabels).map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="payoutMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Способ выплаты</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите способ выплаты" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEnumOptions(PharmacyPayoutMethod, PharmacyPayoutMethodLabels).map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="isRequired"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between rounded-lg border p-3">
                    <FormLabel className="cursor-pointer">Обязательная</FormLabel>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="isAbroad"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between rounded-lg border p-3">
                    <FormLabel className="cursor-pointer">За рубежом</FormLabel>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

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
                disabled={createPharmacy.isPending || updatePharmacy.isPending}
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
