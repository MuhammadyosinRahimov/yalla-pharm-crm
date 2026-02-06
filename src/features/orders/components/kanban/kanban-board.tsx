"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { queryKeys } from "@/lib/query/query-keys";
import { cn } from "@/lib/utils";
import { ordersService } from "../../services/orders.service";
import type { Order } from "../../types/order.types";
import { OrderState } from "../../types/order.types";
import { KANBAN_COLUMNS } from "../../constants/order-status";
import { KanbanColumn } from "./kanban-column";
import { KanbanCard } from "./kanban-card";
import { useOrdersByState } from "../../hooks/use-orders";
import { toast } from "@/hooks/use-toast";

export function KanbanBoard() {
  const queryClient = useQueryClient();
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Fetch orders for each column
  const applicationOrders = useOrdersByState(OrderState.Application);
  const inSearchOrders = useOrdersByState(OrderState.InSearch);
  const waitingClientOrders = useOrdersByState(OrderState.WaitingClient);
  const placementOrders = useOrdersByState(OrderState.Placement);
  const placedOrders = useOrdersByState(OrderState.Placed);

  const columnData: Record<OrderState, { data: Order[]; isLoading: boolean }> = {
    [OrderState.Undefined]: { data: [], isLoading: false },
    [OrderState.Application]: {
      data: applicationOrders.data || [],
      isLoading: applicationOrders.isLoading,
    },
    [OrderState.InSearch]: {
      data: inSearchOrders.data || [],
      isLoading: inSearchOrders.isLoading,
    },
    [OrderState.WaitingClient]: {
      data: waitingClientOrders.data || [],
      isLoading: waitingClientOrders.isLoading,
    },
    [OrderState.Placement]: {
      data: placementOrders.data || [],
      isLoading: placementOrders.isLoading,
    },
    [OrderState.Placed]: {
      data: placedOrders.data || [],
      isLoading: placedOrders.isLoading,
    },
    [OrderState.ReadyForShipment]: { data: [], isLoading: false },
    [OrderState.AcceptedByCourier]: { data: [], isLoading: false },
    [OrderState.Received]: { data: [], isLoading: false },
    [OrderState.OnTheWay]: { data: [], isLoading: false },
    [OrderState.Delivered]: { data: [], isLoading: false },
    [OrderState.Canceled]: { data: [], isLoading: false },
    [OrderState.Returned]: { data: [], isLoading: false },
    [OrderState.Rejection]: { data: [], isLoading: false },
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 5,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const activeData = active.data.current;

    setIsDragging(true);
    if (activeData?.type === "order") {
      setActiveOrder(activeData.order);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    // Handle reordering within columns if needed
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveOrder(null);
    setIsDragging(false);

    if (!over) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    if (!activeData?.order) return;

    const order = activeData.order as Order;
    let newState: OrderState | null = null;

    // Determine the new state
    if (overData?.type === "column") {
      newState = overData.state as OrderState;
    } else if (overData?.type === "order") {
      // Dropped on another order - find its column
      for (const state of KANBAN_COLUMNS) {
        if (columnData[state].data.some((o) => o.id === over.id)) {
          newState = state;
          break;
        }
      }
    }

    if (newState === null || newState === order.orderHistory?.state) return;

    // Store old state for potential rollback
    const oldState = order.orderHistory?.state;

    try {
      // Update the order state
      await ordersService.updateOrderState({ orderId: order.id, state: newState });

      // Invalidate both columns
      queryClient.invalidateQueries({
        queryKey: queryKeys.orders.byStatus(oldState),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.orders.byStatus(newState),
      });

      toast({
        title: "Статус обновлён",
        description: `Заказ #${order.orderNumber || order.id} перемещён`,
      });
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Не удалось обновить статус заказа",
        variant: "destructive",
      });

      // Revert on error
      queryClient.invalidateQueries({
        queryKey: queryKeys.orders.byStatus(oldState),
      });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div
        className={cn(
          "h-full w-full rounded-xl transition-colors duration-200",
          // Subtle background when dragging
          isDragging && "bg-muted/30"
        )}
      >
        <ScrollArea className="h-full w-full">
          <motion.div
            className="flex h-full gap-5 p-5"
            layout
          >
            <AnimatePresence mode="popLayout">
              {KANBAN_COLUMNS.map((state, index) => (
                <motion.div
                  key={state}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <KanbanColumn
                    state={state}
                    orders={columnData[state].data}
                    isLoading={columnData[state].isLoading}
                    isDraggingGlobal={isDragging}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          <ScrollBar orientation="horizontal" className="opacity-70" />
        </ScrollArea>
      </div>

      {/* Drag overlay with premium styling */}
      <DragOverlay dropAnimation={{
        duration: 200,
        easing: "cubic-bezier(0.18, 0.67, 0.6, 1.22)",
      }}>
        {activeOrder && <KanbanCard order={activeOrder} isDragging />}
      </DragOverlay>
    </DndContext>
  );
}
