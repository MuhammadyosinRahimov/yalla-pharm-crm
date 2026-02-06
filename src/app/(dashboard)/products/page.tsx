"use client";

import { useState } from "react";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageContainer, PageHeader } from "@/components/layout";
import { ProductsTable, ProductFormDialog, useProducts } from "@/features/products";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const { data, isLoading } = useProducts({ search: search || undefined });
  
  
  return (
    <PageContainer>
      <PageHeader
        title="Продукты"
        description="Поиск и просмотр лекарств из аптек"
      >
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Создать продукт
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Поиск продуктов</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Поиск по названию..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <ProductsTable
            products={data || []}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>

      <ProductFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </PageContainer>
  );
}
