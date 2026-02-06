import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Unit, CreateUnitDto, UpdateUnitDto } from "../types/unit.types";

/**
 * Service for managing units (measurement units)
 */
export const unitsService = {
  /**
   * Get all units
   */
  async getAll(): Promise<Unit[]> {
    return apiClient.get<Unit[]>(endpoints.units.list);
  },

  /**
   * Get a single unit by ID
   */
  async getById(id: number): Promise<Unit> {
    return apiClient.get<Unit>(endpoints.units.byId(id));
  },

  /**
   * Create a new unit
   */
  async create(data: CreateUnitDto): Promise<Unit> {
    return apiClient.post<Unit>(endpoints.units.create, data);
  },

  /**
   * Update an existing unit
   */
  async update(data: UpdateUnitDto): Promise<Unit> {
    return apiClient.put<Unit>(endpoints.units.update, data);
  },

  /**
   * Delete a unit by ID
   */
  async delete(id: number): Promise<void> {
    await apiClient.delete(endpoints.units.delete(id));
  },
};
