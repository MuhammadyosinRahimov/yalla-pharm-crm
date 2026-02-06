"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2, Search, Plus, Eye } from "lucide-react";
import Link from "next/link";
import { usePharmacies, useDeletePharmacy } from "../hooks/use-pharmacies";
import { PharmacyFormDialog } from "./pharmacy-form-dialog";
import { ConfirmDialog } from "@/components/feedback/confirm-dialog";
import type { Pharmacy } from "../types/pharmacy.types";

export function PharmaciesTable() {
  const [search, setSearch] = useState("");
  const [editingPharmacy, setEditingPharmacy] = useState<Pharmacy | null>(null);
  const [deletingPharmacy, setDeletingPharmacy] = useState<Pharmacy | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const { data: pharmacies, isLoading } = usePharmacies({ search: search || undefined });
  const deletePharmacy = useDeletePharmacy();

  const handleDelete = async () => {
    if (deletingPharmacy) {
      await deletePharmacy.mutateAsync(deletingPharmacy.id);
      setDeletingPharmacy(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Поиск аптек..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Добавить аптеку
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Название</TableHead>
              <TableHead>Адрес</TableHead>
              <TableHead>Контакт</TableHead>
              <TableHead>Страна</TableHead>
              <TableHead>Наценка</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                </TableRow>
              ))
            ) : pharmacies?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                  Аптеки не найдены
                </TableCell>
              </TableRow>
            ) : (
              pharmacies?.map((pharmacy) => (
                <TableRow key={pharmacy.id} interactive>
                  <TableCell className="font-medium">
                    <Link href={`/pharmacies/${pharmacy.id}`} className="hover:underline">
                      {pharmacy.name || "-"}
                    </Link>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">
                    {pharmacy.address || "-"}
                  </TableCell>
                  <TableCell>{pharmacy.contact || "-"}</TableCell>
                  <TableCell>{pharmacy.country || "-"}</TableCell>
                  <TableCell>
                    {pharmacy.markup ? `${pharmacy.markup}%` : "-"}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {pharmacy.isAbroad && (
                        <Badge variant="outline">За рубежом</Badge>
                      )}
                      {pharmacy.isRequired && (
                        <Badge variant="secondary">Обязательная</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/pharmacies/${pharmacy.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            Просмотр
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setEditingPharmacy(pharmacy)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Редактировать
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDeletingPharmacy(pharmacy)}
                          className="text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Удалить
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <PharmacyFormDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />

      <PharmacyFormDialog
        open={!!editingPharmacy}
        onOpenChange={(open) => !open && setEditingPharmacy(null)}
        pharmacy={editingPharmacy || undefined}
      />

      <ConfirmDialog
        open={!!deletingPharmacy}
        onOpenChange={(open) => !open && setDeletingPharmacy(null)}
        title="Удалить аптеку?"
        description={`Вы уверены, что хотите удалить аптеку "${deletingPharmacy?.name}"? Это действие нельзя отменить.`}
        onConfirm={handleDelete}
        isLoading={deletePharmacy.isPending}
      />
    </div>
  );
}
