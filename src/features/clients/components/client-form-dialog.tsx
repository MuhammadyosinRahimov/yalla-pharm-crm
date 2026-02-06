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
  Gender,
  GenderLabels,
  Language,
  LanguageLabels,
  FamilyStatus,
  FamilyStatusLabels,
  EconomicStanding,
  EconomicStandingLabels,
  TypeOfClient,
  TypeOfClientLabels,
  ContactType,
  ContactTypeLabels,
  getEnumOptions,
} from "@/constants/enums";
import { useCreateClient, useUpdateClient } from "../hooks/use-clients";
import type { Client } from "../types/client.types";

const clientSchema = z.object({
  fullName: z.string().min(1, "ФИО обязательно"),
  phoneNumber: z.string().min(1, "Телефон обязателен"),
  street: z.string().optional(),
  landmark: z.string().optional(),
  geolocationOfClientAddress: z.string().optional(),
  age: z.coerce.number().optional(),
  socialUsername: z.string().optional(),
  language: z.coerce.number().optional(),
  havingChildren: z.boolean(),
  havingElderly: z.boolean(),
  gender: z.coerce.number().optional(),
  familyStatus: z.coerce.number().optional(),
  economicStanding: z.coerce.number().optional(),
  childrensAge: z.string().optional(),
  type: z.coerce.number().optional(),
  contactType: z.coerce.number().optional(),
  takeIntoAccount: z.string().optional(),
  discountForClient: z.coerce.number(),
});

interface ClientFormValues {
  fullName: string;
  phoneNumber: string;
  street?: string;
  landmark?: string;
  geolocationOfClientAddress?: string;
  age?: number;
  socialUsername?: string;
  language?: number;
  havingChildren: boolean;
  havingElderly: boolean;
  gender?: number;
  familyStatus?: number;
  economicStanding?: number;
  childrensAge?: string;
  type?: number;
  contactType?: number;
  takeIntoAccount?: string;
  discountForClient: number;
}

interface ClientFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client?: Client;
}

export function ClientFormDialog({ open, onOpenChange, client }: ClientFormDialogProps) {
  const createClient = useCreateClient();
  const updateClient = useUpdateClient();
  const isEditing = !!client;

  const form = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema) as never,
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      street: "",
      landmark: "",
      geolocationOfClientAddress: "",
      age: undefined,
      socialUsername: "",
      language: undefined,
      havingChildren: false,
      havingElderly: false,
      gender: undefined,
      familyStatus: undefined,
      economicStanding: undefined,
      childrensAge: "",
      type: undefined,
      contactType: undefined,
      takeIntoAccount: "",
      discountForClient: 0,
    },
  });

  useEffect(() => {
    if (client) {
      form.reset({
        fullName: client.fullName,
        phoneNumber: client.phoneNumber,
        street: client.street || "",
        landmark: client.landmark || "",
        geolocationOfClientAddress: client.geolocationOfClientAddress || "",
        age: client.age,
        socialUsername: client.socialUsername || "",
        language: client.language,
        havingChildren: client.havingChildren,
        havingElderly: client.havingElderly,
        gender: client.gender,
        familyStatus: client.familyStatus,
        economicStanding: client.economicStanding,
        childrensAge: client.childrensAge || "",
        type: client.type,
        contactType: client.contactType,
        takeIntoAccount: client.takeIntoAccount || "",
        discountForClient: client.discountForClient,
      });
    } else {
      form.reset({
        fullName: "",
        phoneNumber: "",
        street: "",
        landmark: "",
        geolocationOfClientAddress: "",
        age: undefined,
        socialUsername: "",
        language: undefined,
        havingChildren: false,
        havingElderly: false,
        gender: undefined,
        familyStatus: undefined,
        economicStanding: undefined,
        childrensAge: "",
        type: undefined,
        contactType: undefined,
        takeIntoAccount: "",
        discountForClient: 0,
      });
    }
  }, [client, form]);

  const onSubmit = async (values: ClientFormValues) => {
    try {
      if (isEditing) {
        await updateClient.mutateAsync({ id: client.id, ...values });
      } else {
        await createClient.mutateAsync(values);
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
            {isEditing ? "Редактировать клиента" : "Добавить клиента"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ФИО *</FormLabel>
                    <FormControl>
                      <Input placeholder="Иванов Иван Иванович" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Телефон *</FormLabel>
                    <FormControl>
                      <Input placeholder="+7 999 999 99 99" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="street"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Улица</FormLabel>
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
                name="language"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Язык</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите язык" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEnumOptions(Language, LanguageLabels).map((option) => (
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
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Возраст</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="30" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Пол</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите пол" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEnumOptions(Gender, GenderLabels).map((option) => (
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
                name="socialUsername"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Социальные сети</FormLabel>
                    <FormControl>
                      <Input placeholder="@username" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="discountForClient"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Скидка (%)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Тип клиента</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите тип" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEnumOptions(TypeOfClient, TypeOfClientLabels).map((option) => (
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
                name="familyStatus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Семейное положение</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите статус" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEnumOptions(FamilyStatus, FamilyStatusLabels).map((option) => (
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
                name="economicStanding"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Экономическое положение</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите уровень" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEnumOptions(EconomicStanding, EconomicStandingLabels).map((option) => (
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
                name="contactType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Тип контакта</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите тип контакта" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEnumOptions(ContactType, ContactTypeLabels).map((option) => (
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
                name="havingChildren"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between rounded-lg border p-3">
                    <FormLabel className="cursor-pointer">Есть дети</FormLabel>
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
                name="havingElderly"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between rounded-lg border p-3">
                    <FormLabel className="cursor-pointer">Есть пожилые</FormLabel>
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
                disabled={createClient.isPending || updateClient.isPending}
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
