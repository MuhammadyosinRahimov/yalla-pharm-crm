export interface Client {
  id: string;
  fullName: string;
  street?: string;
  landmark?: string;
  geolocationOfClientAddress?: string;
  phoneNumber: string;
  age?: number;
  socialUsername?: string;
  language?: number;
  havingChildren: boolean;
  havingElderly: boolean;
  gender?: number;
  familyStatus?: number;
  economicStanding?: number;
  childrensAge?: string;
  type?: number;
  contactType?: number;
  takeIntoAccount?: string;
  discountForClient: number;
}

export interface CreateClientPayload {
  fullName: string;
  phoneNumber: string;
  street?: string;
  landmark?: string;
  geolocationOfClientAddress?: string;
  age?: number;
  socialUsername?: string;
  language?: number;
  havingChildren?: boolean;
  havingElderly?: boolean;
  gender?: number;
  familyStatus?: number;
  economicStanding?: number;
  childrensAge?: string;
  type?: number;
  contactType?: number;
  takeIntoAccount?: string;
  discountForClient?: number;
}

export interface UpdateClientPayload extends Partial<CreateClientPayload> {
  id: string;
}

export interface ClientFilters {
  search?: string;
  type?: number;
  language?: number;
  page?: number;
  limit?: number;
}
