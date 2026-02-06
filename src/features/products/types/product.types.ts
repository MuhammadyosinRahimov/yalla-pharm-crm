export interface Product {
  id: string;
  name: string;
  type: string;
  dosage: string;
  countOnPackage?: number;
  ageFrom?: number;
  ageTo?: number;
  priceWithMarkup: number;
  priceWithoutMarkup?: number;
  manufacturer: string;
  pathImage: string;
  dificit: boolean;
  releaseForm: string;
  packagingUnit: string;
  typeOfPackaging: string;
  linkProduct: string;
  country: string;
  ageType?: string;
  isRequired: boolean;
  state?: string;
}

export interface CreateProductPayload {
  name: string;
  type: string;
  dosage: string;
  countOnPackage?: number;
  ageFrom?: number;
  ageTo?: number;
  priceWithMarkup: number;
  priceWithoutMarkup?: number;
  manufacturer: string;
  pathImage?: string;
  dificit?: boolean;
  releaseForm: string;
  packagingUnit: string;
  typeOfPackaging: string;
  linkProduct?: string;
  country: string;
  ageType?: string;
  isRequired?: boolean;
  state?: string;
}

export interface UpdateProductPayload extends Partial<CreateProductPayload> {
  id: string;
}

export interface ProductFilters {
  search?: string;
  type?: string;
  manufacturer?: string;
  country?: string;
  releaseForm?: string;
  dificit?: boolean;
  page?: number;
  limit?: number;
}
