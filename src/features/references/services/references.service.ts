import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { ReferenceItem, CreateReferencePayload, UpdateReferencePayload, ReferenceType } from "../types/reference.types";

// Create a generic service factory
const createReferenceService = (endpointConfig: {
  list: string;
  byId: (id: string) => string;
  create: string;
  update: string;
  delete: (id: string) => string;
}) => ({
  async getAll(): Promise<ReferenceItem[]> {
    return apiClient.get<ReferenceItem[]>(endpointConfig.list);
  },

  async getById(id: string): Promise<ReferenceItem> {
    return apiClient.get<ReferenceItem>(endpointConfig.byId(id));
  },

  async create(payload: CreateReferencePayload): Promise<ReferenceItem> {
    return apiClient.post<ReferenceItem>(endpointConfig.create, payload);
  },

  async update(payload: UpdateReferencePayload): Promise<ReferenceItem> {
    return apiClient.post<ReferenceItem>(endpointConfig.update, payload);
  },

  async delete(id: string): Promise<void> {
    return apiClient.delete(endpointConfig.delete(id));
  },
});

// Packaging Types Service
export const packagingTypesService = createReferenceService(endpoints.packagingTypes);

// Packaging Units Service
export const packagingUnitsService = createReferenceService(endpoints.packagingUnits);

// Payment Methods Service
export const paymentMethodsService = createReferenceService(endpoints.paymentMethods);

// Release Forms Service
export const releaseFormsService = createReferenceService(endpoints.releaseForms);

// Categories Service
export const categoriesService = createReferenceService(endpoints.categories);

// For Whom Service
export const forWhomService = createReferenceService(endpoints.forWhom);

// Application Methods Service
export const applicationMethodsService = createReferenceService(endpoints.applicationMethods);

// Organs and Systems Service
export const organsAndSystemsService = createReferenceService(endpoints.organsAndSystems);

// Packaging Materials Service
export const packagingMaterialsService = createReferenceService(endpoints.packagingMaterials);

// Preparation Colors Service
export const preparationColorsService = createReferenceService(endpoints.preparationColors);

// Preparation Materials Service
export const preparationMaterialsService = createReferenceService(endpoints.preparationMaterials);

// Scope of Applications Service
export const scopeOfApplicationsService = createReferenceService(endpoints.scopeOfApplications);

// Time of Applications Service
export const timeOfApplicationsService = createReferenceService(endpoints.timeOfApplications);

// Generic service factory
export const getReferenceService = (type: ReferenceType) => {
  switch (type) {
    case "packagingTypes":
      return packagingTypesService;
    case "packagingUnits":
      return packagingUnitsService;
    case "paymentMethods":
      return paymentMethodsService;
    case "releaseForms":
      return releaseFormsService;
    case "categories":
      return categoriesService;
    case "forWhom":
      return forWhomService;
    case "applicationMethods":
      return applicationMethodsService;
    case "organsAndSystems":
      return organsAndSystemsService;
    case "packagingMaterials":
      return packagingMaterialsService;
    case "preparationColors":
      return preparationColorsService;
    case "preparationMaterials":
      return preparationMaterialsService;
    case "scopeOfApplications":
      return scopeOfApplicationsService;
    case "timeOfApplications":
      return timeOfApplicationsService;
    default:
      throw new Error(`Unknown reference type: ${type}`);
  }
};
