export interface Pharmacy {
  id: string;
  name?: string;
  address?: string;
  landmark?: string;
  contact?: string;
  geolocationLink?: string;
  country?: string;
  markup?: number;
  markupType?: number;
  isRequired: boolean;
  isAbroad: boolean;
  payoutMethod?: number;
}

export interface CreatePharmacyPayload {
  name: string;
  address?: string;
  landmark?: string;
  contact?: string;
  geolocationLink?: string;
  country?: string;
  markup?: number;
  markupType?: number;
  isRequired?: boolean;
  isAbroad?: boolean;
  payoutMethod?: number;
}

export interface UpdatePharmacyPayload extends Partial<CreatePharmacyPayload> {
  id: string;
}

export interface PharmacyFilters {
  search?: string;
  country?: string;
  isAbroad?: boolean;
  page?: number;
  limit?: number;
}
