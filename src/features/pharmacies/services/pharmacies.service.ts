import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Pharmacy, CreatePharmacyPayload, UpdatePharmacyPayload, PharmacyFilters } from "../types/pharmacy.types";

export const pharmaciesService = {
  async getPharmacies(filters?: PharmacyFilters): Promise<Pharmacy[]> {
    const params = new URLSearchParams();

    if (filters?.search) {
      params.append("search", filters.search);
    }
    if (filters?.country) {
      params.append("country", filters.country);
    }
    if (filters?.isAbroad !== undefined) {
      params.append("isAbroad", String(filters.isAbroad));
    }
    if (filters?.page) {
      params.append("page", String(filters.page));
    }
    if (filters?.limit) {
      params.append("limit", String(filters.limit));
    }

    const query = params.toString();
    const url = query ? `${endpoints.pharmacies.list}?${query}` : endpoints.pharmacies.list;

    return apiClient.get<Pharmacy[]>(url);
  },

  async getPharmacyById(id: string): Promise<Pharmacy> {
    return apiClient.get<Pharmacy>(endpoints.pharmacies.byId(id));
  },

  async createPharmacy(payload: CreatePharmacyPayload): Promise<Pharmacy> {
    return apiClient.post<Pharmacy>(endpoints.pharmacies.create, payload);
  },

  async updatePharmacy(payload: UpdatePharmacyPayload): Promise<Pharmacy> {
    return apiClient.post<Pharmacy>(endpoints.pharmacies.update, payload);
  },

  async deletePharmacy(id: string): Promise<void> {
    return apiClient.delete(endpoints.pharmacies.delete(id));
  },
};
