"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, MapPin, Clock, Package, GripVertical } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDateTime, formatCurrency, formatPhone } from "@/lib/utils";
import type { Order } from "../../types/order.types";
import { OrderState } from "../../types/order.types";
import { ORDER_STATE_CONFIG, getOrderRoute } from "../../constants/order-status";

interface KanbanCardProps {
  order: Order;
  isDragging?: boolean;
}

// Status indicator colors
const STATUS_DOT_COLORS: Record<OrderState, string> = {
  [OrderState.Undefined]: "bg-gray-400",
  [OrderState.Application]: "bg-amber-500",
  [OrderState.InSearch]: "bg-blue-500",
  [OrderState.WaitingClient]: "bg-violet-500",
  [OrderState.Placement]: "bg-cyan-500",
  [OrderState.Placed]: "bg-green-500",
  [OrderState.ReadyForShipment]: "bg-teal-500",
  [OrderState.AcceptedByCourier]: "bg-indigo-500",
  [OrderState.Received]: "bg-purple-500",
  [OrderState.OnTheWay]: "bg-sky-500",
  [OrderState.Delivered]: "bg-emerald-500",
  [OrderState.Canceled]: "bg-gray-500",
  [OrderState.Returned]: "bg-orange-500",
  [OrderState.Rejection]: "bg-red-500",
};

export function KanbanCard({ order, isDragging }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({
    id: order.id,
    data: {
      type: "order",
      order,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const orderState = order.orderHistory?.state ?? OrderState.Undefined;
  const stateConfig = ORDER_STATE_CONFIG[orderState] || ORDER_STATE_CONFIG[OrderState.Undefined];
  const dotColor = STATUS_DOT_COLORS[orderState] || STATUS_DOT_COLORS[OrderState.Undefined];
  const isBeingDragged = isDragging || isSortableDragging;

  // Get client info from the nested client object
  const clientName = order.client?.fullName || "Без имени";
  const clientPhone = order.client?.phoneNumber || "";
  const clientAddress = order.client?.street || "";
  const items = order.items || [];

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: isBeingDragged ? 1.05 : 1,
        rotate: isBeingDragged ? 2 : 0,
      }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      whileHover={!isBeingDragged ? { y: -2 } : undefined}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25
      }}
      className={cn(
        "group relative",
        isBeingDragged && "z-50"
      )}
    >
      {/* Drag handle - visible on hover */}
      <div
        {...listeners}
        className={cn(
          "absolute left-0 top-0 bottom-0 w-6 flex items-center justify-center",
          "cursor-grab active:cursor-grabbing",
          "opacity-0 group-hover:opacity-100 transition-opacity",
          "text-muted-foreground hover:text-foreground",
          isBeingDragged && "opacity-100"
        )}
      >
        <GripVertical className="h-4 w-4" />
      </div>

      <Link href={getOrderRoute(order.orderHistory?.state ?? OrderState.Application, order.id)}>
        <Card
          className={cn(
            "overflow-hidden transition-all duration-200",
            "hover:shadow-md hover:border-border/80",
            // Dragging state
            isBeingDragged && [
              "shadow-2xl shadow-black/20 dark:shadow-black/40",
              "ring-2 ring-primary/50",
              "border-primary/30"
            ],
            // Normal state
            !isBeingDragged && "bg-card"
          )}
        >
          {/* Status indicator bar at top */}
          <div className={cn("h-0.5 w-full", dotColor)} />

          <CardContent className="p-3 pl-5">
            {/* Header */}
            <div className="mb-2.5 flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate leading-tight">
                  {clientName}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  #{order.orderNumber || order.id}
                </p>
              </div>
              <Badge
                variant={stateConfig.badgeVariant as "default" | "secondary" | "destructive" | "outline" | "success" | "warning"}
                className="shrink-0 text-[10px]"
                dot
              >
                {stateConfig.labelShort}
              </Badge>
            </div>

            {/* Contact info */}
            <div className="mb-2.5 space-y-1">
              {clientPhone && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Phone className="h-3 w-3 shrink-0" />
                  <span className="truncate">{formatPhone(clientPhone)}</span>
                </div>
              )}
              {clientAddress && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">{clientAddress}</span>
                </div>
              )}
            </div>

            {/* Items preview */}
            <div className="mb-2.5 p-2 rounded-md bg-muted/50 dark:bg-muted/30">
              <div className="flex items-center gap-1.5 mb-1">
                <Package className="h-3 w-3 text-muted-foreground" />
                <p className="text-xs font-medium">
                  {items.length} товар(ов)
                </p>
              </div>
              <div className="space-y-0.5">
                {items.slice(0, 2).map((item, index) => (
                  <p key={index} className="text-xs text-muted-foreground truncate">
                    {item.productName} <span className="text-foreground">×{item.quantity}</span>
                  </p>
                ))}
                {items.length > 2 && (
                  <p className="text-xs text-primary/80 font-medium">
                    +{items.length - 2} ещё
                  </p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-border/50">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{order.createdAt ? formatDateTime(order.createdAt) : "—"}</span>
              </div>
              <p className="text-sm font-semibold text-foreground">
                {formatCurrency(order.amountWithMarkup ?? 0)}
              </p>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
