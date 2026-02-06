"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Upload, ImageIcon, X } from "lucide-react";
import {
  useCreateProductTemplate,
  useUpdateProductTemplate,
  useUploadProductImage,
} from "../hooks/use-product-templates";
import { useAllReferenceData } from "../hooks/use-reference-data";
import type { ProductTemplate } from "../types/product-template.types";

const templateSchema = z.object({
  name: z.string().min(1, "Название обязательно"),
  nickname: z.string().optional(),
  activeIngredient: z.string().optional(),
  dosage: z.string().optional(),
  dosageUnit: z.string().optional(),
  minimumQuantityPerPiece: z.coerce.number().optional(),
  packQuantityOrDrugVolume: z.string().optional(),
  packagingUnit: z.string().optional(),
  preparationTaste: z.string().optional(),
  ageFrom: z.coerce.number().optional(),
  ageTo: z.coerce.number().optional(),
  instructions: z.string().optional(),
  indicationForUse: z.string().optional(),
  contraindicationForUse: z.string().optional(),
  symptom: z.string().optional(),
  forAllergySufferers: z.string().optional(),
  forDiabetics: z.string().optional(),
  forPregnantWomen: z.string().optional(),
  forChildren: z.string().optional(),
  forDriver: z.string().optional(),
  seasonOfApplication: z.string().optional(),
  driedFruit: z.string().optional(),
  comment: z.string().optional(),
  withCaution: z.string().optional(),
  vacationCondition: z.string().optional(),
  pathImage: z.string().optional(),
  // Required reference data fields
  categoryId: z.string().min(1, "Категория обязательна"),
  forWhomId: z.string().min(1, "Для кого обязательно"),
  applicationMethodId: z.string().min(1, "Способ применения обязателен"),
  packagingMaterialId: z.string().min(1, "Материал упаковки обязателен"),
  preparationColorId: z.string().min(1, "Цвет препарата обязателен"),
  preparationMaterialId: z.string().min(1, "Материал препарата обязателен"),
  timeOfApplicationId: z.string().min(1, "Время применения обязательно"),
  // Optional reference data fields
  organsAndSystemsId: z.string().optional(),
  scopeOfApplicationId: z.string().optional(),
});

type TemplateFormValues = z.infer<typeof templateSchema>;

interface ProductTemplateFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template?: ProductTemplate;
}

export function ProductTemplateFormDialog({
  open,
  onOpenChange,
  template,
}: ProductTemplateFormDialogProps) {
  const createTemplate = useCreateProductTemplate();
  const updateTemplate = useUpdateProductTemplate();
  const uploadImage = useUploadProductImage();
  const referenceData = useAllReferenceData();
  const isEditing = !!template;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  const form = useForm<TemplateFormValues>({
    resolver: zodResolver(templateSchema) as never,
    defaultValues: {
      name: "",
      nickname: "",
      activeIngredient: "",
      dosage: "",
      dosageUnit: "",
      minimumQuantityPerPiece: undefined,
      packQuantityOrDrugVolume: "",
      packagingUnit: "",
      preparationTaste: "",
      ageFrom: undefined,
      ageTo: undefined,
      instructions: "",
      indicationForUse: "",
      contraindicationForUse: "",
      symptom: "",
      forAllergySufferers: "",
      forDiabetics: "",
      forPregnantWomen: "",
      forChildren: "",
      forDriver: "",
      seasonOfApplication: "",
      driedFruit: "",
      comment: "",
      withCaution: "",
      vacationCondition: "",
      pathImage: "",
      categoryId: "",
      forWhomId: "",
      applicationMethodId: "",
      packagingMaterialId: "",
      preparationColorId: "",
      preparationMaterialId: "",
      timeOfApplicationId: "",
      organsAndSystemsId: "",
      scopeOfApplicationId: "",
    },
  });

  useEffect(() => {
    if (template) {
      form.reset({
        name: template.name || "",
        nickname: template.nickname || "",
        activeIngredient: template.activeIngredient || "",
        dosage: template.dosage || "",
        dosageUnit: template.dosageUnit || "",
        minimumQuantityPerPiece: template.minimumQuantityPerPiece,
        packQuantityOrDrugVolume: template.packQuantityOrDrugVolume || "",
        packagingUnit: template.packagingUnit || "",
        preparationTaste: template.preparationTaste || "",
        ageFrom: template.ageFrom,
        ageTo: template.ageTo,
        instructions: template.instructions || "",
        indicationForUse: template.indicationForUse || "",
        contraindicationForUse: template.contraindicationForUse || "",
        symptom: template.symptom || "",
        forAllergySufferers: template.forAllergySufferers || "",
        forDiabetics: template.forDiabetics || "",
        forPregnantWomen: template.forPregnantWomen || "",
        forChildren: template.forChildren || "",
        forDriver: template.forDriver || "",
        seasonOfApplication: template.seasonOfApplication || "",
        driedFruit: template.driedFruit || "",
        comment: template.comment || "",
        withCaution: template.withCaution || "",
        vacationCondition: template.vacationCondition || "",
        pathImage: template.pathImage || "",
        categoryId: template.categoryId || "",
        forWhomId: template.forWhomId || "",
        applicationMethodId: template.applicationMethodId || "",
        packagingMaterialId: template.packagingMaterialId || "",
        preparationColorId: template.preparationColorId || "",
        preparationMaterialId: template.preparationMaterialId || "",
        timeOfApplicationId: template.timeOfApplicationId || "",
        organsAndSystemsId: template.organsAndSystemsId || "",
        scopeOfApplicationId: template.scopeOfApplicationId || "",
      });
      // eslint-disable-next-line react-hooks/set-state-in-effect -- needed to sync form state with preview image
      setPreviewImage(template.pathImage || null);
      setPendingFile(null);
    } else {
      form.reset({
        name: "",
        nickname: "",
        activeIngredient: "",
        dosage: "",
        dosageUnit: "",
        minimumQuantityPerPiece: undefined,
        packQuantityOrDrugVolume: "",
        packagingUnit: "",
        preparationTaste: "",
        ageFrom: undefined,
        ageTo: undefined,
        instructions: "",
        indicationForUse: "",
        contraindicationForUse: "",
        symptom: "",
        forAllergySufferers: "",
        forDiabetics: "",
        forPregnantWomen: "",
        forChildren: "",
        forDriver: "",
        seasonOfApplication: "",
        driedFruit: "",
        comment: "",
        withCaution: "",
        vacationCondition: "",
        pathImage: "",
        categoryId: "",
        forWhomId: "",
        applicationMethodId: "",
        packagingMaterialId: "",
        preparationColorId: "",
        preparationMaterialId: "",
        timeOfApplicationId: "",
        organsAndSystemsId: "",
        scopeOfApplicationId: "",
      });
      setPreviewImage(null);
      setPendingFile(null);
    }
  }, [template, form]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // If editing, upload immediately
      if (isEditing && template?.id) {
        try {
          const result = await uploadImage.mutateAsync({ file, productTemplateId: template.id });
          form.setValue("pathImage", result.path);
          setPreviewImage(result.path);
        } catch {
          // Error handled by mutation
        }
      } else {
        // For new templates, store file and show preview
        setPendingFile(file);
        const reader = new FileReader();
        reader.onload = (e) => {
          setPreviewImage(e.target?.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleRemoveImage = () => {
    form.setValue("pathImage", "");
    setPreviewImage(null);
    setPendingFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (values: TemplateFormValues) => {
    try {
      if (isEditing) {
        await updateTemplate.mutateAsync({ id: template.id, ...values });
      } else {
        // Create template first
        const newTemplate = await createTemplate.mutateAsync(values);

        // If there's a pending file, upload it now
        if (pendingFile && newTemplate?.id) {
          try {
            await uploadImage.mutateAsync({ file: pendingFile, productTemplateId: newTemplate.id });
          } catch {
            // Image upload failed, but template was created
          }
        }
      }
      onOpenChange(false);
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Редактировать шаблон" : "Добавить шаблон"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Image Upload */}
            <div className="flex items-start gap-4 pb-4 border-b">
              <div className="relative">
                {previewImage ? (
                  <div className="relative">
                    <Image
                      src={previewImage}
                      alt="Preview"
                      width={100}
                      height={100}
                      className="rounded-lg object-cover"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute -right-2 -top-2 h-6 w-6"
                      onClick={handleRemoveImage}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ) : (
                  <div
                    className="flex h-[100px] w-[100px] cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadImage.isPending}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  {uploadImage.isPending ? "Загрузка..." : "Загрузить изображение"}
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  PNG, JPG до 5MB
                </p>
              </div>
            </div>

            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="basic">Основное</TabsTrigger>
                <TabsTrigger value="references">Категории</TabsTrigger>
                <TabsTrigger value="dosage">Дозировка</TabsTrigger>
                <TabsTrigger value="indications">Показания</TabsTrigger>
                <TabsTrigger value="special">Особые</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel>Название *</FormLabel>
                        <FormControl>
                          <Input placeholder="Название препарата" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="nickname"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Псевдоним</FormLabel>
                        <FormControl>
                          <Input placeholder="Краткое название" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="activeIngredient"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Активное вещество</FormLabel>
                        <FormControl>
                          <Input placeholder="Активное вещество" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="packagingUnit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Единица упаковки</FormLabel>
                        <FormControl>
                          <Input placeholder="Блистер, флакон..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="packQuantityOrDrugVolume"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Количество/Объём</FormLabel>
                        <FormControl>
                          <Input placeholder="10 шт, 100 мл..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="preparationTaste"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Вкус препарата</FormLabel>
                        <FormControl>
                          <Input placeholder="Клубника, мята..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="vacationCondition"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Условия отпуска</FormLabel>
                        <FormControl>
                          <Input placeholder="По рецепту / Без рецепта" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>

              <TabsContent value="references" className="space-y-4 mt-4">
                {referenceData.isLoading ? (
                  <div className="grid grid-cols-2 gap-4">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div key={i} className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="categoryId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Категория *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите категорию" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.categories.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="forWhomId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Для кого *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите для кого" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.forWhom.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="applicationMethodId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Способ применения *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите способ" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.applicationMethods.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="timeOfApplicationId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Время применения *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите время" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.timeOfApplications.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="packagingMaterialId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Материал упаковки *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите материал" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.packagingMaterials.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="preparationColorId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Цвет препарата *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите цвет" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.preparationColors.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="preparationMaterialId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Материал препарата *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите материал" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.preparationMaterials.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="organsAndSystemsId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Органы и системы</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value || ""}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите орган/систему" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.organsAndSystems.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="scopeOfApplicationId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Область применения</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value || ""}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите область" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {referenceData.scopeOfApplications.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </TabsContent>

              <TabsContent value="dosage" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="dosage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Дозировка</FormLabel>
                        <FormControl>
                          <Input placeholder="100" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="dosageUnit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Единица дозировки</FormLabel>
                        <FormControl>
                          <Input placeholder="мг, мл..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="minimumQuantityPerPiece"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Мин. кол-во в упаковке</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="10" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="seasonOfApplication"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Сезон применения</FormLabel>
                        <FormControl>
                          <Input placeholder="Круглый год, зима..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="col-span-2 grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="ageFrom"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Возраст от (лет)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="ageTo"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Возраст до (лет)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="99" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="instructions"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel>Инструкция по применению</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Инструкция по применению препарата..."
                            className="min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>

              <TabsContent value="indications" className="space-y-4 mt-4">
                <div className="grid grid-cols-1 gap-4">
                  <FormField
                    control={form.control}
                    name="indicationForUse"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Показания к применению</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Показания к применению..."
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contraindicationForUse"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Противопоказания</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Противопоказания..."
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="symptom"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Симптомы</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="При каких симптомах применяется..."
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="withCaution"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>С осторожностью</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Применять с осторожностью при..."
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>

              <TabsContent value="special" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="forAllergySufferers"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Для аллергиков</FormLabel>
                        <FormControl>
                          <Input placeholder="Подходит / Не подходит" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="forDiabetics"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Для диабетиков</FormLabel>
                        <FormControl>
                          <Input placeholder="Подходит / Не подходит" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="forPregnantWomen"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Для беременных</FormLabel>
                        <FormControl>
                          <Input placeholder="Разрешено / Запрещено" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="forChildren"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Для детей</FormLabel>
                        <FormControl>
                          <Input placeholder="С какого возраста" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="forDriver"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Для водителей</FormLabel>
                        <FormControl>
                          <Input placeholder="Разрешено / Запрещено" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="driedFruit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Сухофрукты</FormLabel>
                        <FormControl>
                          <Input placeholder="Содержит / Не содержит" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel>Комментарий</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Дополнительные комментарии..."
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Отмена
              </Button>
              <Button
                type="submit"
                disabled={createTemplate.isPending || updateTemplate.isPending}
              >
                {isEditing ? "Сохранить" : "Создать"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
