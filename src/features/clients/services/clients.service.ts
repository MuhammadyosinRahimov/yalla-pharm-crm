import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Client, CreateClientPayload, UpdateClientPayload, ClientFilters } from "../types/client.types";

export const clientsService = {
  async getClients(filters?: ClientFilters): Promise<Client[]> {
    const params = new URLSearchParams();

    if (filters?.search) {
      params.append("search", filters.search);
    }
    if (filters?.type) {
      params.append("type", String(filters.type));
    }
    if (filters?.language) {
      params.append("language", String(filters.language));
    }
    if (filters?.page) {
      params.append("page", String(filters.page));
    }
    if (filters?.limit) {
      params.append("limit", String(filters.limit));
    }

    const query = params.toString();
    const url = query ? `${endpoints.clients.list}?${query}` : endpoints.clients.list;

    return apiClient.get<Client[]>(url);
  },

  async getClientById(id: string): Promise<Client> {
    return apiClient.get<Client>(endpoints.clients.byId(id));
  },

  async createClient(payload: CreateClientPayload): Promise<Client> {
    return apiClient.post<Client>(endpoints.clients.create, payload);
  },

  async updateClient(payload: UpdateClientPayload): Promise<Client> {
    return apiClient.post<Client>(endpoints.clients.update, payload);
  },

  async deleteClient(id: string): Promise<void> {
    return apiClient.delete(endpoints.clients.delete(id));
  },
};
