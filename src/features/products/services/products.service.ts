import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Product, ProductFilters, CreateProductPayload, UpdateProductPayload } from "../types/product.types";

export const productsService = {
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    const params = new URLSearchParams();

    if (filters?.search) {
      params.append("search", filters.search);
    }
    if (filters?.type) {
      params.append("type", filters.type);
    }
    if (filters?.manufacturer) {
      params.append("manufacturer", filters.manufacturer);
    }
    if (filters?.country) {
      params.append("country", filters.country);
    }
    if (filters?.releaseForm) {
      params.append("releaseForm", filters.releaseForm);
    }
    if (filters?.dificit !== undefined) {
      params.append("dificit", String(filters.dificit));
    }
    if (filters?.page) {
      params.append("page", String(filters.page));
    }
    if (filters?.limit) {
      params.append("limit", String(filters.limit));
    }

    const query = params.toString();
    const url = query ? `${endpoints.products.list}?${query}` : endpoints.products.list;

    return apiClient.get<Product[]>(url);
  },

  async searchProducts(query: string): Promise<Product[]> {
    const params = new URLSearchParams({ q: query });
    return apiClient.get<Product[]>(`${endpoints.products.search}?${params}`);
  },

  async getProductById(id: string): Promise<Product> {
    return apiClient.get<Product>(endpoints.products.byId(id));
  },

  async getProductByPharmacy(pharmacy: string, id: string): Promise<Product> {
    return apiClient.get<Product>(endpoints.products.byPharmacy(pharmacy, id));
  },

  async createProduct(payload: CreateProductPayload): Promise<Product> {
    return apiClient.post<Product>(endpoints.products.create, payload);
  },

  async updateProduct(payload: UpdateProductPayload): Promise<Product> {
    return apiClient.post<Product>(endpoints.products.update, payload);
  },

  async deleteProduct(id: string): Promise<void> {
    return apiClient.delete(endpoints.products.delete(id));
  },
};
