"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Order } from "../../types/order.types";
import { OrderState } from "../../types/order.types";
import { ORDER_STATE_CONFIG } from "../../constants/order-status";
import { KanbanCard } from "./kanban-card";
import { KanbanCardSkeleton } from "./kanban-card-skeleton";

interface KanbanColumnProps {
  state: OrderState;
  orders: Order[];
  isLoading?: boolean;
  isDraggingGlobal?: boolean;
}

// Color mapping for status indicator bar
const STATUS_INDICATOR_COLORS: Record<OrderState, string> = {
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

export function KanbanColumn({ state, orders, isLoading, isDraggingGlobal }: KanbanColumnProps) {
  const config = ORDER_STATE_CONFIG[state];
  const indicatorColor = STATUS_INDICATOR_COLORS[state];

  const { setNodeRef, isOver } = useDroppable({
    id: `column-${state}`,
    data: {
      type: "column",
      state,
    },
  });

  const orderIds = orders.map((order) => order.id);

  return (
    <motion.div
      layout
      className={cn(
        "flex h-full w-[280px] shrink-0 flex-col rounded-xl",
        // Base styling
        "bg-card/50 dark:bg-card/30",
        "border border-border/50",
        // Hover state
        "hover:border-border/80 transition-all duration-200",
        // Droppable state
        isDraggingGlobal && "border-dashed",
        isOver && [
          "border-primary/50 bg-primary/5",
          "ring-2 ring-primary/20",
          "shadow-lg shadow-primary/10"
        ]
      )}
    >
      {/* Status indicator bar */}
      <div
        className={cn(
          "h-1 w-full rounded-t-xl transition-all duration-200",
          indicatorColor,
          isOver && "h-1.5"
        )}
      />

      {/* Column Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-border/50">
        <div className="flex items-center gap-2.5">
          {/* Status dot */}
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full shrink-0",
              indicatorColor
            )}
          />
          <h3 className="font-semibold text-sm text-foreground">
            {config.labelShort}
          </h3>
          <Badge
            variant="secondary"
            className={cn(
              "h-5 px-1.5 text-xs font-medium",
              "bg-muted/80 dark:bg-muted/50"
            )}
          >
            {orders.length}
          </Badge>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Column Content */}
      <ScrollArea className="flex-1">
        <div
          ref={setNodeRef}
          className={cn(
            "min-h-[200px] p-2 transition-all duration-200",
            // Drop zone highlight
            isOver && "bg-primary/5"
          )}
        >
          <SortableContext items={orderIds} strategy={verticalListSortingStrategy}>
            <AnimatePresence mode="popLayout">
              {isLoading ? (
                <div className="space-y-2.5">
                  <KanbanCardSkeleton />
                  <KanbanCardSkeleton />
                  <KanbanCardSkeleton />
                </div>
              ) : orders.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={cn(
                    "flex h-32 items-center justify-center",
                    "text-sm text-muted-foreground",
                    "border-2 border-dashed border-border/50 rounded-lg",
                    "transition-colors duration-200",
                    isOver && "border-primary/50 bg-primary/5"
                  )}
                >
                  {isOver ? (
                    <span className="text-primary font-medium">Отпустите здесь</span>
                  ) : (
                    <span>Нет заказов</span>
                  )}
                </motion.div>
              ) : (
                <div className="space-y-2.5">
                  {orders.map((order, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.02 }}
                    >
                      <KanbanCard order={order} />
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </SortableContext>
        </div>
      </ScrollArea>

      {/* Column footer with total */}
      {orders.length > 0 && (
        <div className="px-3 py-2 border-t border-border/50 bg-muted/30">
          <p className="text-xs text-muted-foreground">
            Всего: <span className="font-medium text-foreground">{orders.length}</span> заказ(ов)
          </p>
        </div>
      )}
    </motion.div>
  );
}
