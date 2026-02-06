"use client";

import { useEffect } from "react";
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
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { useCreateProduct, useUpdateProduct } from "../hooks/use-products";
import { usePharmacies } from "@/features/pharmacies/hooks/use-pharmacies";
import { useProductTemplates } from "@/features/product-templates/hooks/use-product-templates";
import { useReleaseForms, usePackagingTypes, usePackagingUnits } from "@/features/references/hooks/use-references";
import type { Product } from "../types/product.types";

const productSchema = z.object({
  name: z.string().min(1, "Название обязательно"),
  type: z.string().optional(),
  dosage: z.string().optional(),
  countOnPackage: z.coerce.number().optional(),
  ageFrom: z.coerce.number().optional(),
  ageTo: z.coerce.number().optional(),
  priceWithMarkup: z.coerce.number().min(0, "Цена должна быть положительной"),
  priceWithoutMarkup: z.coerce.number().optional(),
  manufacturer: z.string().optional(),
  pathImage: z.string().optional(),
  dificit: z.boolean().default(false),
  releaseFormId: z.string().optional(),
  packagingUnitId: z.string().optional(),
  packagingTypeId: z.string().optional(),
  linkProduct: z.string().optional(),
  country: z.string().optional(),
  ageType: z.string().optional(),
  isRequired: z.boolean().default(false),
  pharmacyId: z.string().optional(),
  productTemplateId: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product;
}

export function ProductFormDialog({
  open,
  onOpenChange,
  product,
}: ProductFormDialogProps) {
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const { data: pharmacies, isLoading: pharmaciesLoading } = usePharmacies();
  const { data: templates, isLoading: templatesLoading } = useProductTemplates();
  const { data: releaseForms, isLoading: releaseFormsLoading } = useReleaseForms();
  const { data: packagingTypes, isLoading: packagingTypesLoading } = usePackagingTypes();
  const { data: packagingUnits, isLoading: packagingUnitsLoading } = usePackagingUnits();

  const isEditing = !!product;
  const isLoadingReferences = pharmaciesLoading || templatesLoading || releaseFormsLoading || packagingTypesLoading || packagingUnitsLoading;

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as never,
    defaultValues: {
      name: "",
      type: "",
      dosage: "",
      countOnPackage: undefined,
      ageFrom: undefined,
      ageTo: undefined,
      priceWithMarkup: 0,
      priceWithoutMarkup: undefined,
      manufacturer: "",
      pathImage: "",
      dificit: false,
      releaseFormId: "",
      packagingUnitId: "",
      packagingTypeId: "",
      linkProduct: "",
      country: "",
      ageType: "",
      isRequired: false,
      pharmacyId: "",
      productTemplateId: "",
    },
  });

  useEffect(() => {
    if (product) {
      form.reset({
        name: product.name || "",
        type: product.type || "",
        dosage: product.dosage || "",
        countOnPackage: product.countOnPackage,
        ageFrom: product.ageFrom,
        ageTo: product.ageTo,
        priceWithMarkup: product.priceWithMarkup || 0,
        priceWithoutMarkup: product.priceWithoutMarkup,
        manufacturer: product.manufacturer || "",
        pathImage: product.pathImage || "",
        dificit: product.dificit || false,
        releaseFormId: "",
        packagingUnitId: "",
        packagingTypeId: "",
        linkProduct: product.linkProduct || "",
        country: product.country || "",
        ageType: product.ageType || "",
        isRequired: product.isRequired || false,
        pharmacyId: "",
        productTemplateId: "",
      });
    } else {
      form.reset({
        name: "",
        type: "",
        dosage: "",
        countOnPackage: undefined,
        ageFrom: undefined,
        ageTo: undefined,
        priceWithMarkup: 0,
        priceWithoutMarkup: undefined,
        manufacturer: "",
        pathImage: "",
        dificit: false,
        releaseFormId: "",
        packagingUnitId: "",
        packagingTypeId: "",
        linkProduct: "",
        country: "",
        ageType: "",
        isRequired: false,
        pharmacyId: "",
        productTemplateId: "",
      });
    }
  }, [product, form]);

  const onSubmit = async (values: ProductFormValues) => {
    try {
      // Map form values to API payload
      const payload = {
        name: values.name,
        type: values.type || "",
        dosage: values.dosage || "",
        countOnPackage: values.countOnPackage,
        ageFrom: values.ageFrom,
        ageTo: values.ageTo,
        priceWithMarkup: values.priceWithMarkup,
        priceWithoutMarkup: values.priceWithoutMarkup,
        manufacturer: values.manufacturer || "",
        pathImage: values.pathImage || "",
        dificit: values.dificit,
        releaseForm: releaseForms?.find(r => r.id === values.releaseFormId)?.name || "",
        packagingUnit: packagingUnits?.find(u => u.id === values.packagingUnitId)?.name || "",
        typeOfPackaging: packagingTypes?.find(t => t.id === values.packagingTypeId)?.name || "",
        linkProduct: values.linkProduct || "",
        country: values.country || "",
        ageType: values.ageType || "",
        isRequired: values.isRequired,
      };

      if (isEditing) {
        await updateProduct.mutateAsync({ id: product.id, ...payload });
      } else {
        await createProduct.mutateAsync(payload);
      }
      onOpenChange(false);
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Редактировать продукт" : "Создать продукт"}
          </DialogTitle>
        </DialogHeader>

        {isLoadingReferences ? (
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Название *</FormLabel>
                      <FormControl>
                        <Input placeholder="Название продукта" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="pharmacyId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Аптека</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите аптеку" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {pharmacies?.map((pharmacy) => (
                            <SelectItem key={pharmacy.id} value={pharmacy.id}>
                              {pharmacy.name}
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
                  name="productTemplateId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Шаблон продукта</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите шаблон" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {templates?.map((template) => (
                            <SelectItem key={template.id} value={template.id}>
                              {template.name}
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
                  name="priceWithMarkup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Цена с наценкой *</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" placeholder="0.00" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="priceWithoutMarkup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Цена без наценки</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" placeholder="0.00" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="releaseFormId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Форма выпуска</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите форму" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {releaseForms?.map((form) => (
                            <SelectItem key={form.id} value={form.id}>
                              {form.name}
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
                  name="packagingTypeId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Тип упаковки</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите тип" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {packagingTypes?.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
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
                  name="packagingUnitId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Единица упаковки</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите единицу" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {packagingUnits?.map((unit) => (
                            <SelectItem key={unit.id} value={unit.id}>
                              {unit.name}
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
                  name="manufacturer"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Производитель</FormLabel>
                      <FormControl>
                        <Input placeholder="Название производителя" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Страна</FormLabel>
                      <FormControl>
                        <Input placeholder="Страна производства" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="dosage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Дозировка</FormLabel>
                      <FormControl>
                        <Input placeholder="100мг" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="countOnPackage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Кол-во в упаковке</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="10" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="dificit"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-lg border p-3">
                      <FormLabel className="cursor-pointer">Дефицит</FormLabel>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="isRequired"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-lg border p-3">
                      <FormLabel className="cursor-pointer">Обязательный</FormLabel>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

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
                  disabled={createProduct.isPending || updateProduct.isPending}
                >
                  {isEditing ? "Сохранить" : "Создать"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
