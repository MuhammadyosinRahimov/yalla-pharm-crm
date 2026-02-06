/**
 * Unit entity type representing a measurement unit
 */
export interface Unit {
  id: number;
  name: string;
  fullName: string;
}

/**
 * DTO for creating a new unit
 */
export interface CreateUnitDto {
  name: string;
  fullName: string;
}

/**
 * DTO for updating an existing unit
 */
export interface UpdateUnitDto {
  id: number;
  name: string;
  fullName: string;
}

/**
 * API response for unit list
 */
export interface UnitsListResponse {
  data: Unit[];
  total?: number;
}

/**
 * Form data for unit creation/editing
 */
export interface UnitFormData {
  name: string;
  fullName: string;
}
