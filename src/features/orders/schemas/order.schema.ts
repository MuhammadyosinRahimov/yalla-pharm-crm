import { z } from "zod";

const orderItemSchema = z.object({
  productName: z.string().min(1, "Название товара обязательно"),
  quantity: z.number().int().positive("Количество должно быть больше 0"),
  unit: z.string().min(1, "Единица измерения обязательна"),
  price: z.number().nonnegative("Цена не может быть отрицательной"),
  pharmacyId: z.string().optional(),
});

export const createOrderSchema = z.object({
  clientId: z.string().min(1, "Выберите клиента"),
  comment: z.string().max(1000, "Комментарий не должен превышать 1000 символов").optional(),
  items: z.array(orderItemSchema).min(1, "Добавьте хотя бы один товар"),
});

export const updateOrderSchema = createOrderSchema.partial();

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    "consulting",
    "in_search",
    "awaiting_client",
    "placement",
    "confirmed",
    "delivered",
    "returned",
    "rejected",
    "cancelled",
  ]),
  notes: z.string().max(500).optional(),
});

export type CreateOrderFormValues = z.infer<typeof createOrderSchema>;
export type UpdateOrderFormValues = z.infer<typeof updateOrderSchema>;
export type UpdateOrderStatusFormValues = z.infer<typeof updateOrderStatusSchema>;
