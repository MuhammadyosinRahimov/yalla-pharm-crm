export interface ReferenceItem {
  id: string;
  name: string;
  parentId?: string;
}

export interface CreateReferencePayload {
  name: string;
}

export interface UpdateReferencePayload {
  id: string;
  name: string;
}

export type ReferenceType =
  | "packagingTypes"
  | "packagingUnits"
  | "paymentMethods"
  | "releaseForms"
  | "categories"
  | "forWhom"
  | "applicationMethods"
  | "organsAndSystems"
  | "packagingMaterials"
  | "preparationColors"
  | "preparationMaterials"
  | "scopeOfApplications"
  | "timeOfApplications";

export const REFERENCE_CONFIG: Record<
  ReferenceType,
  {
    title: string;
    titlePlural: string;
    description: string;
  }
> = {
  packagingTypes: {
    title: "Тип упаковки",
    titlePlural: "Типы упаковки",
    description: "Управление типами упаковки",
  },
  packagingUnits: {
    title: "Единица упаковки",
    titlePlural: "Единицы упаковки",
    description: "Управление единицами упаковки",
  },
  paymentMethods: {
    title: "Способ оплаты",
    titlePlural: "Способы оплаты",
    description: "Управление способами оплаты",
  },
  releaseForms: {
    title: "Форма выпуска",
    titlePlural: "Формы выпуска",
    description: "Управление формами выпуска",
  },
  categories: {
    title: "Категория",
    titlePlural: "Категории",
    description: "Управление категориями продуктов",
  },
  forWhom: {
    title: "Для кого",
    titlePlural: "Для кого",
    description: "Управление целевой аудиторией",
  },
  applicationMethods: {
    title: "Способ применения",
    titlePlural: "Способы применения",
    description: "Управление способами применения",
  },
  organsAndSystems: {
    title: "Орган/система",
    titlePlural: "Органы и системы",
    description: "Управление органами и системами",
  },
  packagingMaterials: {
    title: "Материал упаковки",
    titlePlural: "Материалы упаковки",
    description: "Управление материалами упаковки",
  },
  preparationColors: {
    title: "Цвет препарата",
    titlePlural: "Цвета препаратов",
    description: "Управление цветами препаратов",
  },
  preparationMaterials: {
    title: "Материал препарата",
    titlePlural: "Материалы препаратов",
    description: "Управление материалами препаратов",
  },
  scopeOfApplications: {
    title: "Область применения",
    titlePlural: "Области применения",
    description: "Управление областями применения",
  },
  timeOfApplications: {
    title: "Время применения",
    titlePlural: "Время применения",
    description: "Управление временем применения",
  },
};
