import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function Shimmer({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-shimmer rounded bg-gradient-to-r from-muted via-muted/50 to-muted",
        "bg-[length:200%_100%]",
        className
      )}
    />
  );
}

export function KanbanCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      {/* Status indicator bar */}
      <Shimmer className="h-0.5 w-full rounded-none" />

      <CardContent className="p-3 pl-5">
        {/* Header */}
        <div className="mb-2.5 flex items-start justify-between gap-2">
          <div className="flex-1">
            <Shimmer className="h-4 w-32 mb-1.5" />
            <Shimmer className="h-3 w-16" />
          </div>
          <Shimmer className="h-5 w-16 rounded-full" />
        </div>

        {/* Contact info */}
        <div className="mb-2.5 space-y-1.5">
          <div className="flex items-center gap-1.5">
            <Shimmer className="h-3 w-3 rounded-full" />
            <Shimmer className="h-3 w-24" />
          </div>
          <div className="flex items-center gap-1.5">
            <Shimmer className="h-3 w-3 rounded-full" />
            <Shimmer className="h-3 w-32" />
          </div>
        </div>

        {/* Items preview */}
        <div className="mb-2.5 p-2 rounded-md bg-muted/30">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Shimmer className="h-3 w-3 rounded-full" />
            <Shimmer className="h-3 w-16" />
          </div>
          <div className="space-y-1">
            <Shimmer className="h-3 w-full" />
            <Shimmer className="h-3 w-3/4" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-1.5">
            <Shimmer className="h-3 w-3 rounded-full" />
            <Shimmer className="h-3 w-20" />
          </div>
          <Shimmer className="h-4 w-16" />
        </div>
      </CardContent>
    </Card>
  );
}

// Multiple card skeleton for column loading
export function KanbanColumnSkeleton() {
  return (
    <div className="space-y-2.5">
      <KanbanCardSkeleton />
      <KanbanCardSkeleton />
      <KanbanCardSkeleton />
    </div>
  );
}
