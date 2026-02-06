import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageContainer, PageHeader } from "@/components/layout";
import { KanbanBoard } from "@/features/orders";

export default function DashboardPage() {
  return (
    <PageContainer className="flex flex-col p-0">
      <div className="border-b p-4 md:p-6">
        <PageHeader
          title="Kanban доска"
          description="Управляйте заказами перетаскиванием между колонками"
        >
          <Button asChild>
            <Link href="/orders/new">
              <Plus className="mr-2 h-4 w-4" />
              Новый заказ
            </Link>
          </Button>
        </PageHeader>
      </div>
      <div className="flex-1 overflow-hidden">
        <KanbanBoard />
      </div>
    </PageContainer>
  );
}
