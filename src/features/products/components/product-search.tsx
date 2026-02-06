"use client";

import { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatCurrency } from "@/lib/utils";
import { useSearchProducts } from "../hooks/use-products";
import type { Product } from "../types/product.types";

interface ProductSearchProps {
  onSelect?: (product: Product) => void;
}

export function ProductSearch({ onSelect }: ProductSearchProps) {
  const [query, setQuery] = useState("");
  const { data: products, isLoading } = useSearchProducts(query);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Поиск лекарств..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {query.length >= 2 && (
        <Card>
          <CardContent className="p-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : !products?.length ? (
              <div className="py-4 text-center text-sm text-muted-foreground">
                Ничего не найдено
              </div>
            ) : (
              <ScrollArea className="max-h-80">
                <div className="space-y-1">
                  {products.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onSelect?.(product)}
                      className="flex w-full items-center justify-between rounded-md p-2 text-left hover:bg-accent"
                    >
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{product.type || "Без категории"}</span>
                          <Badge
                            variant={!product.dificit ? "default" : "secondary"}
                            className="h-5"
                          >
                            {!product.dificit ? "В наличии" : "Нет в наличии"}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(product.priceWithMarkup)}</p>
                        <p className="text-xs text-muted-foreground">/{product.packagingUnit || "шт"}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
