import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";

export interface ReferenceItem {
  id: string;
  name: string;
  parentId?: string;
}

// Categories
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.categories.list),
  });
}

// For Whom
export function useForWhom() {
  return useQuery({
    queryKey: ["forWhom"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.forWhom.list),
  });
}

// Application Methods
export function useApplicationMethods() {
  return useQuery({
    queryKey: ["applicationMethods"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.applicationMethods.list),
  });
}

// Organs and Systems
export function useOrgansAndSystems() {
  return useQuery({
    queryKey: ["organsAndSystems"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.organsAndSystems.list),
  });
}

// Packaging Materials
export function usePackagingMaterials() {
  return useQuery({
    queryKey: ["packagingMaterials"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.packagingMaterials.list),
  });
}

// Preparation Colors
export function usePreparationColors() {
  return useQuery({
    queryKey: ["preparationColors"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.preparationColors.list),
  });
}

// Preparation Materials
export function usePreparationMaterials() {
  return useQuery({
    queryKey: ["preparationMaterials"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.preparationMaterials.list),
  });
}

// Scope of Applications
export function useScopeOfApplications() {
  return useQuery({
    queryKey: ["scopeOfApplications"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.scopeOfApplications.list),
  });
}

// Time of Applications
export function useTimeOfApplications() {
  return useQuery({
    queryKey: ["timeOfApplications"],
    queryFn: () => apiClient.get<ReferenceItem[]>(endpoints.timeOfApplications.list),
  });
}

// Hook to fetch all reference data at once
export function useAllReferenceData() {
  const categories = useCategories();
  const forWhom = useForWhom();
  const applicationMethods = useApplicationMethods();
  const organsAndSystems = useOrgansAndSystems();
  const packagingMaterials = usePackagingMaterials();
  const preparationColors = usePreparationColors();
  const preparationMaterials = usePreparationMaterials();
  const scopeOfApplications = useScopeOfApplications();
  const timeOfApplications = useTimeOfApplications();

  const isLoading =
    categories.isLoading ||
    forWhom.isLoading ||
    applicationMethods.isLoading ||
    organsAndSystems.isLoading ||
    packagingMaterials.isLoading ||
    preparationColors.isLoading ||
    preparationMaterials.isLoading ||
    scopeOfApplications.isLoading ||
    timeOfApplications.isLoading;

  return {
    categories: categories.data || [],
    forWhom: forWhom.data || [],
    applicationMethods: applicationMethods.data || [],
    organsAndSystems: organsAndSystems.data || [],
    packagingMaterials: packagingMaterials.data || [],
    preparationColors: preparationColors.data || [],
    preparationMaterials: preparationMaterials.data || [],
    scopeOfApplications: scopeOfApplications.data || [],
    timeOfApplications: timeOfApplications.data || [],
    isLoading,
  };
}
