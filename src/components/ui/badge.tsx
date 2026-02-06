import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border border-transparent bg-primary text-primary-foreground shadow-sm",
        secondary:
          "border border-transparent bg-secondary text-secondary-foreground",
        destructive:
          "border border-transparent bg-destructive text-destructive-foreground shadow-sm",
        outline:
          "border border-input text-foreground",
        success:
          "border border-transparent bg-success text-success-foreground shadow-sm",
        warning:
          "border border-transparent bg-warning text-warning-foreground shadow-sm",

        // Order status badges with background colors
        consulting:
          "border-transparent bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400",
        inSearch:
          "border-transparent bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-400",
        awaiting:
          "border-transparent bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-400",
        placement:
          "border-transparent bg-cyan-100 text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-400",
        confirmed:
          "border-transparent bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-400",
        delivered:
          "border-transparent bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400",
        returned:
          "border-transparent bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-400",
        rejected:
          "border-transparent bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-400",
        cancelled:
          "border-transparent bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-400",
      },
      size: {
        default: "px-2.5 py-0.5 text-xs",
        sm: "px-2 py-0.5 text-[10px]",
        lg: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  /** Optional dot indicator */
  dot?: boolean;
  /** Dot color (uses variant color by default) */
  dotColor?: string;
}

function Badge({ className, variant, size, dot, dotColor, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            "mr-1.5 h-1.5 w-1.5 rounded-full",
            dotColor || "bg-current opacity-70"
          )}
        />
      )}
      {children}
    </div>
  );
}

// Status badge component for order statuses
interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  status: 'consulting' | 'inSearch' | 'awaiting' | 'placement' | 'confirmed' | 'delivered' | 'returned' | 'rejected' | 'cancelled';
}

const statusLabels: Record<StatusBadgeProps['status'], string> = {
  consulting: 'Консультация',
  inSearch: 'В поиске',
  awaiting: 'Ожидание',
  placement: 'Размещение',
  confirmed: 'Подтверждён',
  delivered: 'Доставлен',
  returned: 'Возврат',
  rejected: 'Отклонён',
  cancelled: 'Отменён',
};

function StatusBadge({ status, children, ...props }: StatusBadgeProps) {
  return (
    <Badge variant={status} dot {...props}>
      {children || statusLabels[status]}
    </Badge>
  );
}

export { Badge, StatusBadge, badgeVariants };
