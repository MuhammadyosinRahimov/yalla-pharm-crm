export interface ProductTemplate {
  id: string;
  categoryId?: string;
  name: string;
  nickname?: string;
  type?: string;
  manufacturer?: string;
  country?: string;
  activeIngredient?: string;
  dosage?: string;
  dosageUnit?: string;
  minimumQuantityPerPiece?: number;
  packQuantityOrDrugVolume?: string;
  packagingUnit?: string;
  preparationTaste?: string;
  ageFrom?: number;
  ageTo?: number;
  instructions?: string;
  indicationForUse?: string;
  contraindicationForUse?: string;
  symptom?: string;
  forAllergySufferers?: string;
  forDiabetics?: string;
  forPregnantWomen?: string;
  forChildren?: string;
  forDriver?: string;
  seasonOfApplication?: string;
  driedFruit?: string;
  comment?: string;
  withCaution?: string;
  vacationCondition?: string;
  forWhomId?: string;
  applicationMethodId?: string;
  organsAndSystemsId?: string;
  packagingMaterialId?: string;
  preparationColorId?: string;
  preparationMaterialId?: string;
  scopeOfApplicationId?: string;
  timeOfApplicationId?: string;
  pathImage?: string;
}

export interface CreateProductTemplatePayload {
  categoryId?: string;
  name: string;
  nickname?: string;
  activeIngredient?: string;
  dosage?: string;
  dosageUnit?: string;
  minimumQuantityPerPiece?: number;
  packQuantityOrDrugVolume?: string;
  packagingUnit?: string;
  preparationTaste?: string;
  ageFrom?: number;
  ageTo?: number;
  instructions?: string;
  indicationForUse?: string;
  contraindicationForUse?: string;
  symptom?: string;
  forAllergySufferers?: string;
  forDiabetics?: string;
  forPregnantWomen?: string;
  forChildren?: string;
  forDriver?: string;
  seasonOfApplication?: string;
  driedFruit?: string;
  comment?: string;
  withCaution?: string;
  vacationCondition?: string;
  forWhomId?: string;
  applicationMethodId?: string;
  organsAndSystemsId?: string;
  packagingMaterialId?: string;
  preparationColorId?: string;
  preparationMaterialId?: string;
  scopeOfApplicationId?: string;
  timeOfApplicationId?: string;
}

export interface UpdateProductTemplatePayload extends Partial<CreateProductTemplatePayload> {
  id: string;
}

export interface ProductTemplateFilters {
  search?: string;
  categoryId?: string;
  type?: string;
  manufacturer?: string;
  country?: string;
  page?: number;
  limit?: number;
}
