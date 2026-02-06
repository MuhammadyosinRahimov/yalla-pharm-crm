"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { User } from "../types/user.types";
import { useCreateUser, useUpdateUser } from "../hooks/use-users";
import type { UserRole } from "@/types/api.types";

// UserRole enum values matching backend
const USER_ROLES = {
  SuperAdmin: 1,
  Operator: 2,
  Financier: 3,
  Administrator: 4,
  Analyst: 5,
  Courier: 6,
} as const;

const ROLE_LABELS: Record<string, string> = {
  SuperAdmin: "Супер Админ",
  Administrator: "Администратор",
  Operator: "Оператор",
  Financier: "Финансист",
  Analyst: "Аналитик",
  Courier: "Курьер",
};

const userSchema = z.object({
  firstName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  lastName: z.string().min(2, "Фамилия должна содержать минимум 2 символа"),
  email: z.string().email("Неверный формат email"),
  password: z.string().min(6, "Пароль должен быть минимум 6 символов").optional(),
  role: z.number().min(1, "Выберите роль"),
  phoneNumber: z.string().optional(),
});

type UserFormValues = z.infer<typeof userSchema>;

interface UserFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: User | null;
}

export function UserFormDialog({ open, onOpenChange, user }: UserFormDialogProps) {
  const isEditing = !!user;
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      role: USER_ROLES.Operator,
      phoneNumber: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        role: USER_ROLES[user.role as keyof typeof USER_ROLES] || USER_ROLES.Operator,
        phoneNumber: user.phoneNumber || "",
      });
    } else {
      reset({
        firstName: "",
        lastName: "",
        email: "",
        role: USER_ROLES.Operator,
        phoneNumber: "",
      });
    }
  }, [user, reset]);

  const onSubmit = (data: UserFormValues) => {
    // Convert role number back to string for API
    const roleString = Object.entries(USER_ROLES).find(
      ([, value]) => value === data.role
    )?.[0] as UserRole;

    if (isEditing) {
      updateUser.mutate(
        {
          id: user!.id,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          role: roleString,
          phoneNumber: data.phoneNumber || "",
        },
        {
          onSuccess: () => {
            onOpenChange(false);
            reset();
          },
        }
      );
    } else {
      createUser.mutate(
        {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.password || "default123",
          role: roleString,
          phoneNumber: data.phoneNumber || "",
        },
        {
          onSuccess: () => {
            onOpenChange(false);
            reset();
          },
        }
      );
    }
  };

  const isPending = createUser.isPending || updateUser.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Редактировать пользователя" : "Новый пользователь"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">Имя *</Label>
              <Input
                id="firstName"
                placeholder="Введите имя"
                {...register("firstName")}
                aria-invalid={!!errors.firstName}
              />
              {errors.firstName && (
                <p className="text-sm text-destructive">{errors.firstName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Фамилия *</Label>
              <Input
                id="lastName"
                placeholder="Введите фамилию"
                {...register("lastName")}
                aria-invalid={!!errors.lastName}
              />
              {errors.lastName && (
                <p className="text-sm text-destructive">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              placeholder="email@example.com"
              {...register("email")}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          {!isEditing && (
            <div className="space-y-2">
              <Label htmlFor="password">Пароль *</Label>
              <Input
                id="password"
                type="password"
                placeholder="Введите пароль"
                {...register("password")}
                aria-invalid={!!errors.password}
              />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password.message}</p>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Label>Роль *</Label>
            <Select
              value={String(watch("role"))}
              onValueChange={(value) => setValue("role", Number(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Выберите роль" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(USER_ROLES).map(([key, value]) => (
                  <SelectItem key={key} value={String(value)}>
                    {ROLE_LABELS[key] || key}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.role && (
              <p className="text-sm text-destructive">{errors.role.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phoneNumber">Телефон</Label>
            <Input
              id="phoneNumber"
              placeholder="+998 XX XXX XX XX"
              {...register("phoneNumber")}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Отмена
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Сохранение...
                </>
              ) : isEditing ? (
                "Сохранить"
              ) : (
                "Создать"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
