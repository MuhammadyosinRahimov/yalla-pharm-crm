"use client";

import { ArrowLeft, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { type Order, OrderState } from "../../types/order.types";
import { ORDER_STATE_CONFIG } from "../../constants/order-status";
import { useDeleteOrder } from "../../hooks/use-order-mutations";

interface OrderDetailHeaderProps {
  order: Order;
}

export function OrderDetailHeader({ order }: OrderDetailHeaderProps) {
  const router = useRouter();
  const deleteOrder = useDeleteOrder();
  const orderState = order.orderHistory?.state ?? OrderState.Undefined;
  const stateConfig = ORDER_STATE_CONFIG[orderState];

  // Get client info from nested object
  const clientName = order.client?.fullName || "Без имени";
  const clientPhone = order.client?.phoneNumber || "";

  const handleDelete = () => {
    deleteOrder.mutate(order.id, {
      onSuccess: () => {
        router.push("/");
      },
    });
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">
              Заказ #{order.orderNumber || order.id}
            </h1>
            <Badge className={cn(stateConfig.bgColor, stateConfig.color)}>
              {stateConfig.label}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {clientName}
            {clientPhone && ` - ${clientPhone}`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Edit className="mr-2 h-4 w-4" />
          Редактировать
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm">
              <Trash2 className="mr-2 h-4 w-4" />
              Удалить
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Удалить заказ?</AlertDialogTitle>
              <AlertDialogDescription>
                Это действие нельзя отменить. Заказ #{order.orderNumber || order.id} будет удалён навсегда.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Отмена</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Удалить
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
