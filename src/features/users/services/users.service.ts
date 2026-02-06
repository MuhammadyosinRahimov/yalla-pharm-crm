import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { User, CreateUserPayload, UpdateUserPayload, UserFilters } from "../types/user.types";

export const usersService = {
  async getUsers(filters?: UserFilters): Promise<User[]> {
    const params = new URLSearchParams();

    if (filters?.search) {
      params.append("search", filters.search);
    }
    if (filters?.role) {
      params.append("role", filters.role);
    }
    if (filters?.page) {
      params.append("page", String(filters.page));
    }
    if (filters?.limit) {
      params.append("limit", String(filters.limit));
    }

    const query = params.toString();
    const url = query ? `${endpoints.users.list}?${query}` : endpoints.users.list;

    return apiClient.get<User[]>(url);
  },

  async getUserById(id: string): Promise<User> {
    return apiClient.get<User>(endpoints.users.byId(id));
  },

  async createUser(payload: CreateUserPayload): Promise<User> {
    return apiClient.post<User>(endpoints.users.create, payload);
  },

  async updateUser(payload: UpdateUserPayload): Promise<User> {
    // Backend uses POST /user/update instead of PATCH /users/{id}
    return apiClient.post<User>(endpoints.users.update, payload);
  },

  async deleteUser(id: string): Promise<void> {
    return apiClient.delete(endpoints.users.delete(id));
  },
};
