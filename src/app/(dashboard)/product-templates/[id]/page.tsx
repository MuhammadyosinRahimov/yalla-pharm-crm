"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Pill, Calendar, AlertTriangle, Info, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageContainer, PageHeader } from "@/components/layout";
import { useProductTemplate } from "@/features/product-templates/hooks/use-product-templates";

export default function ProductTemplateDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: template, isLoading, error } = useProductTemplate(id);

  if (isLoading) {
    return (
      <PageContainer>
        <div className="space-y-6">
          <Skeleton className="h-10 w-48" />
          <div className="grid gap-6 md:grid-cols-3">
            <Skeleton className="h-64" />
            <Skeleton className="h-64 md:col-span-2" />
          </div>
        </div>
      </PageContainer>
    );
  }

  if (error || !template) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-lg text-muted-foreground">Шаблон не найден</p>
          <Button variant="outline" className="mt-4" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Назад
          </Button>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title={template.name}
        description={template.nickname || `ID: ${template.id}`}
      >
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Назад
          </Button>
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Image and Basic Info */}
        <div className="space-y-6">
          {/* Image */}
          <Card>
            <CardContent className="p-6">
              {template.pathImage ? (
                <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                  <Image
                    src={template.pathImage}
                    alt={template.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-muted">
                  <Pill className="h-16 w-16 text-muted-foreground" />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Основная информация
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {template.activeIngredient && (
                <div>
                  <p className="text-sm text-muted-foreground">Активное вещество</p>
                  <p className="font-medium">{template.activeIngredient}</p>
                </div>
              )}
              {(template.dosage || template.dosageUnit) && (
                <div>
                  <p className="text-sm text-muted-foreground">Дозировка</p>
                  <p className="font-medium">
                    {template.dosage} {template.dosageUnit}
                  </p>
                </div>
              )}
              {template.packQuantityOrDrugVolume && (
                <div>
                  <p className="text-sm text-muted-foreground">Объём/Количество</p>
                  <p className="font-medium">{template.packQuantityOrDrugVolume}</p>
                </div>
              )}
              {template.packagingUnit && (
                <div>
                  <p className="text-sm text-muted-foreground">Упаковка</p>
                  <p className="font-medium">{template.packagingUnit}</p>
                </div>
              )}
              {template.vacationCondition && (
                <div>
                  <p className="text-sm text-muted-foreground">Условия отпуска</p>
                  <Badge variant="outline">{template.vacationCondition}</Badge>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Detailed Info */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="indications" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="indications">Показания</TabsTrigger>
              <TabsTrigger value="instructions">Инструкция</TabsTrigger>
              <TabsTrigger value="special">Особые</TabsTrigger>
              <TabsTrigger value="age">Возраст</TabsTrigger>
            </TabsList>

            <TabsContent value="indications" className="mt-4 space-y-4">
              {template.indicationForUse && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Heart className="h-4 w-4 text-green-500" />
                      Показания к применению
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="whitespace-pre-wrap">{template.indicationForUse}</p>
                  </CardContent>
                </Card>
              )}

              {template.contraindicationForUse && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      Противопоказания
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="whitespace-pre-wrap">{template.contraindicationForUse}</p>
                  </CardContent>
                </Card>
              )}

              {template.symptom && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Симптомы</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="whitespace-pre-wrap">{template.symptom}</p>
                  </CardContent>
                </Card>
              )}

              {template.withCaution && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      С осторожностью
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="whitespace-pre-wrap">{template.withCaution}</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="instructions" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Инструкция по применению</CardTitle>
                </CardHeader>
                <CardContent>
                  {template.instructions ? (
                    <p className="whitespace-pre-wrap">{template.instructions}</p>
                  ) : (
                    <p className="text-muted-foreground">Инструкция не указана</p>
                  )}
                </CardContent>
              </Card>

              {template.seasonOfApplication && (
                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle className="text-base">Сезон применения</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{template.seasonOfApplication}</p>
                  </CardContent>
                </Card>
              )}

              {template.preparationTaste && (
                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle className="text-base">Вкус</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{template.preparationTaste}</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="special" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Особые указания</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <span className="text-sm">Для аллергиков</span>
                      <Badge variant={template.forAllergySufferers ? "default" : "secondary"}>
                        {template.forAllergySufferers || "—"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <span className="text-sm">Для диабетиков</span>
                      <Badge variant={template.forDiabetics ? "default" : "secondary"}>
                        {template.forDiabetics || "—"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <span className="text-sm">Для беременных</span>
                      <Badge variant={template.forPregnantWomen ? "default" : "secondary"}>
                        {template.forPregnantWomen || "—"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <span className="text-sm">Для детей</span>
                      <Badge variant={template.forChildren ? "default" : "secondary"}>
                        {template.forChildren || "—"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <span className="text-sm">Для водителей</span>
                      <Badge variant={template.forDriver ? "default" : "secondary"}>
                        {template.forDriver || "—"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <span className="text-sm">Сухофрукты</span>
                      <Badge variant={template.driedFruit ? "default" : "secondary"}>
                        {template.driedFruit || "—"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {template.comment && (
                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle className="text-base">Комментарий</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="whitespace-pre-wrap">{template.comment}</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="age" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Возрастные ограничения
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="p-4 rounded-lg border text-center">
                      <p className="text-sm text-muted-foreground">Возраст от</p>
                      <p className="text-2xl font-bold">
                        {template.ageFrom !== undefined ? `${template.ageFrom} лет` : "—"}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg border text-center">
                      <p className="text-sm text-muted-foreground">Возраст до</p>
                      <p className="text-2xl font-bold">
                        {template.ageTo !== undefined ? `${template.ageTo} лет` : "—"}
                      </p>
                    </div>
                  </div>

                  {template.minimumQuantityPerPiece && (
                    <div className="mt-4 p-4 rounded-lg border">
                      <p className="text-sm text-muted-foreground">Минимальное количество в упаковке</p>
                      <p className="text-xl font-bold">{template.minimumQuantityPerPiece} шт</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </PageContainer>
  );
}
