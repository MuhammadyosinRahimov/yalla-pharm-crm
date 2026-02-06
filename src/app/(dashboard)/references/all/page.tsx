"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmDialog } from "@/components/feedback";
import { ReferenceFormDialog } from "@/features/references/components/reference-form-dialog";
import {
  useReferenceItems,
  useDeleteReferenceItem,
} from "@/features/references/hooks/use-references";
import {
  REFERENCE_CONFIG,
  type ReferenceType,
  type ReferenceItem,
} from "@/features/references/types/reference.types";

const TEMPLATE_REFERENCES: ReferenceType[] = [
  "categories",
  "forWhom",
  "applicationMethods",
  "timeOfApplications",
  "organsAndSystems",
  "scopeOfApplications",
  "packagingMaterials",
  "preparationColors",
  "preparationMaterials",
];

function ReferenceTable({ type }: { type: ReferenceType }) {
  const { data: items, isLoading } = useReferenceItems(type);
  const deleteItem = useDeleteReferenceItem(type);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ReferenceItem | undefined>();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const config = REFERENCE_CONFIG[type];

  const handleEdit = (item: ReferenceItem) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  const handleCreate = () => {
    setEditingItem(undefined);
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (deleteId) {
      await deleteItem.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-muted-foreground">
          {config.description}
        </p>
        <Button onClick={handleCreate} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Добавить
        </Button>
      </div>

      {items && items.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Название</TableHead>
              <TableHead className="w-[100px]">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleEdit(item)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => setDeleteId(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          Нет записей. Нажмите &quot;Добавить&quot; чтобы создать первую.
        </div>
      )}

      <ReferenceFormDialog
        type={type}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        item={editingItem}
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        title={`Удалить ${config.title.toLowerCase()}?`}
        description="Это действие нельзя отменить. Запись будет удалена навсегда."
        confirmText="Удалить"
        onConfirm={handleDelete}
        variant="destructive"
      />
    </>
  );
}

export default function AllReferencesPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Все справочники"
        description="Управление всеми справочными данными для шаблонов продуктов"
      />

      <Card>
        <CardHeader>
          <CardTitle>Справочники шаблонов продуктов</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="categories">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-5 mb-4">
              <TabsTrigger value="categories">Категории</TabsTrigger>
              <TabsTrigger value="forWhom">Для кого</TabsTrigger>
              <TabsTrigger value="applicationMethods">Применение</TabsTrigger>
              <TabsTrigger value="timeOfApplications">Время</TabsTrigger>
              <TabsTrigger value="organsAndSystems">Органы</TabsTrigger>
            </TabsList>
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-6">
              <TabsTrigger value="scopeOfApplications">Область</TabsTrigger>
              <TabsTrigger value="packagingMaterials">Мат. упаковки</TabsTrigger>
              <TabsTrigger value="preparationColors">Цвета</TabsTrigger>
              <TabsTrigger value="preparationMaterials">Мат. препарата</TabsTrigger>
            </TabsList>

            {TEMPLATE_REFERENCES.map((type) => (
              <TabsContent key={type} value={type}>
                <ReferenceTable type={type} />
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
