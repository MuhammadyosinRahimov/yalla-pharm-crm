"use client";

import { use } from "react";
import Image from "next/image";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageContainer } from "@/components/layout";
import { formatCurrency } from "@/lib/utils";
import { useProduct } from "@/features/products";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { data: product, isLoading, error } = useProduct(id);

  if (isLoading) {
    return (
      <PageContainer className="flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </PageContainer>
    );
  }

  if (error || !product) {
    return (
      <PageContainer>
        <div className="text-center">
          <h2 className="text-xl font-semibold">Продукт не найден</h2>
          <p className="text-muted-foreground">
            Продукт не существует или был удалён
          </p>
          <Button className="mt-4" asChild>
            <Link href="/products">Вернуться к списку</Link>
          </Button>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/products">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <p className="text-muted-foreground">
              {product.manufacturer} - {product.country}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Product Image */}
          {product.pathImage && (
            <Card>
              <CardContent className="p-4">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                  <Image
                    src={product.pathImage}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Информация о продукте</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Тип</span>
                  <span className="font-medium">{product.type || "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Форма выпуска</span>
                  <span className="font-medium">{product.releaseForm || "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Дозировка</span>
                  <span className="font-medium">{product.dosage || "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Упаковка</span>
                  <span className="font-medium">
                    {product.countOnPackage} {product.packagingUnit} ({product.typeOfPackaging})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Производитель</span>
                  <span className="font-medium">{product.manufacturer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Страна</span>
                  <span className="font-medium">{product.country}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Наличие</span>
                  <Badge variant={!product.dificit ? "default" : "secondary"}>
                    {!product.dificit ? "В наличии" : "Дефицит"}
                  </Badge>
                </div>
                {product.ageFrom !== undefined && product.ageTo !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Возраст</span>
                    <span className="font-medium">
                      {product.ageFrom} - {product.ageTo} лет
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Цена</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(product.priceWithMarkup)}
                </p>
                {product.priceWithoutMarkup && (
                  <p className="text-sm text-muted-foreground">
                    Без наценки: {formatCurrency(product.priceWithoutMarkup)}
                  </p>
                )}
                <p className="text-muted-foreground">за {product.packagingUnit}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {product.linkProduct && (
          <Card>
            <CardHeader>
              <CardTitle>Ссылка на продукт</CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href={product.linkProduct}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {product.linkProduct}
              </a>
            </CardContent>
          </Card>
        )}
      </div>
    </PageContainer>
  );
}
