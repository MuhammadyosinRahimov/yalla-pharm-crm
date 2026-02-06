import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type {
  ProductTemplate,
  CreateProductTemplatePayload,
  UpdateProductTemplatePayload,
  ProductTemplateFilters,
} from "../types/product-template.types";

export const productTemplatesService = {
  async getTemplates(filters?: ProductTemplateFilters): Promise<ProductTemplate[]> {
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
    if (filters?.page) {
      params.append("page", String(filters.page));
    }
    if (filters?.limit) {
      params.append("limit", String(filters.limit));
    }

    const query = params.toString();
    const url = query ? `${endpoints.productTemplates.list}?${query}` : endpoints.productTemplates.list;

    return apiClient.get<ProductTemplate[]>(url);
  },

  async getTemplateById(id: string): Promise<ProductTemplate> {
    return apiClient.get<ProductTemplate>(endpoints.productTemplates.byId(id));
  },

  async createTemplate(payload: CreateProductTemplatePayload): Promise<ProductTemplate> {
    return apiClient.post<ProductTemplate>(endpoints.productTemplates.create, payload);
  },

  async updateTemplate(payload: UpdateProductTemplatePayload): Promise<ProductTemplate> {
    return apiClient.post<ProductTemplate>(endpoints.productTemplates.update, payload);
  },

  async deleteTemplate(id: string): Promise<void> {
    return apiClient.delete(endpoints.productTemplates.delete(id));
  },

  async uploadImage(file: File, productTemplateId?: string): Promise<{ path: string; imagePath?: string }> {
    const formData = new FormData();
    formData.append("Image", file);
    formData.append("ProductTemplateId", productTemplateId || "temp");

    const response = await apiClient.post<{ imagePath: string }>(
      endpoints.productTemplates.uploadImage,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return { path: response.imagePath, imagePath: response.imagePath };
  },
};
