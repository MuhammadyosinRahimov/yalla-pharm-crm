export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

// User roles from backend
export type UserRole =
  | "Undefined"
  | "SuperAdmin"
  | "Operator"
  | "Financier"
  | "Administrator"
  | "Analyst"
  | "Courier";

// Order states from backend
export enum OrderState {
  Undefined = 0,
  Application = 1, // Консультация
  InSearch = 2, // В поиске
  WaitingClient = 3, // Ожидание клиента
  Placement = 4, // Размещение
  Placed = 5, // Размещён
  ReadyForShipment = 6, // Готов к отправке
  AcceptedByCourier = 7, // Принят курьером
  Received = 8, // Получен
  OnTheWay = 9, // В пути
  Delivered = 10, // Доставлен
  Canceled = 11, // Отменён
  Returned = 12, // Возвращён
  Rejection = 13, // Отклонён
}

// User
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  role: UserRole;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

// Client
export interface Client {
  id: string;
  fullName: string;
  street?: string;
  landmark?: string;
  geolocationOfClientAddress?: string;
  phoneNumber: string;
  age?: number;
  socialUsername?: string;
  language?: string;
  havingChildren: boolean;
  havingElderly: boolean;
  gender?: string;
  familyStatus?: string;
  economicStanding?: string;
  childrensAge?: string;
  type?: string;
  contactType?: string;
  takeIntoAccount?: string;
  discountForClient: number;
}

// Pharmacy
export interface Pharmacy {
  id: string;
  name?: string;
  address?: string;
  landmark?: string;
  contact?: string;
  geolocationLink?: string;
  country?: string;
  markup?: number;
  markupType?: string;
  isRequired: boolean;
  isAbroad: boolean;
  payoutMethod?: string;
}

// Product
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

// Reference items (справочники)
export interface ReferenceItem {
  id: string;
  name: string;
}

export type PackagingType = ReferenceItem;
export type PackagingUnit = ReferenceItem;
export type PaymentMethod = ReferenceItem;
export type ReleaseForm = ReferenceItem;

// Product Template
export interface ProductTemplate {
  id: string;
  name: string;
  type?: string;
  dosage?: string;
  countOnPackage?: number;
  manufacturer?: string;
  pathImage?: string;
  releaseForm?: string;
  packagingUnit?: string;
  typeOfPackaging?: string;
  country?: string;
}

// Order
export interface Order {
  id: string;
  orderNumber?: string;
  client?: Client;
  clientId?: string;
  state: OrderState;
  items: OrderItem[];
  totalAmount: number;
  notes?: string;
  assignedTo?: string;
  assignedUser?: User;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unit: string;
  price: number;
  pharmacy?: string;
  pharmacyId?: string;
}

// Create/Update payloads
export interface CreateUserPayload {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface UpdateUserPayload {
  id: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
  role?: UserRole;
}

export interface CreateClientPayload {
  fullName: string;
  phoneNumber: string;
  street?: string;
  landmark?: string;
  geolocationOfClientAddress?: string;
  age?: number;
  socialUsername?: string;
  language?: string;
  havingChildren?: boolean;
  havingElderly?: boolean;
  gender?: string;
  familyStatus?: string;
  economicStanding?: string;
  childrensAge?: string;
  type?: string;
  contactType?: string;
  takeIntoAccount?: string;
  discountForClient?: number;
}

export interface UpdateClientPayload extends Partial<CreateClientPayload> {
  id: string;
}

export interface CreatePharmacyPayload {
  name: string;
  address?: string;
  landmark?: string;
  contact?: string;
  geolocationLink?: string;
  country?: string;
  markup?: number;
  markupType?: string;
  isRequired?: boolean;
  isAbroad?: boolean;
  payoutMethod?: string;
}

export interface UpdatePharmacyPayload extends Partial<CreatePharmacyPayload> {
  id: string;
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

export interface CreateReferencePayload {
  name: string;
}

export interface UpdateReferencePayload {
  id: string;
  name: string;
}

export interface UpdateOrderStatePayload {
  orderId: string;
  state: OrderState;
  notes?: string;
}
