export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    user: () => [...queryKeys.auth.all, "user"] as const,
  },
  orders: {
    all: ["orders"] as const,
    lists: () => [...queryKeys.orders.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.orders.lists(), filters] as const,
    byStatus: (status: number) =>
      [...queryKeys.orders.all, "status", status] as const,
    details: () => [...queryKeys.orders.all, "detail"] as const,
    detail: (id: string | number) => [...queryKeys.orders.details(), id] as const,
  },
  products: {
    all: ["products"] as const,
    lists: () => [...queryKeys.products.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.products.lists(), filters] as const,
    search: (query: string) =>
      [...queryKeys.products.all, "search", query] as const,
    details: () => [...queryKeys.products.all, "detail"] as const,
    detail: (id: string | number) =>
      [...queryKeys.products.details(), id] as const,
  },
  users: {
    all: ["users"] as const,
    lists: () => [...queryKeys.users.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.users.lists(), filters] as const,
    details: () => [...queryKeys.users.all, "detail"] as const,
    detail: (id: string | number) => [...queryKeys.users.details(), id] as const,
  },
  units: {
    all: ["units"] as const,
    lists: () => [...queryKeys.units.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.units.lists(), filters] as const,
    details: () => [...queryKeys.units.all, "detail"] as const,
    detail: (id: string | number) => [...queryKeys.units.details(), id] as const,
  },
  clients: {
    all: ["clients"] as const,
    lists: () => [...queryKeys.clients.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.clients.lists(), filters] as const,
    details: () => [...queryKeys.clients.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.clients.details(), id] as const,
  },
  pharmacies: {
    all: ["pharmacies"] as const,
    lists: () => [...queryKeys.pharmacies.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.pharmacies.lists(), filters] as const,
    details: () => [...queryKeys.pharmacies.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.pharmacies.details(), id] as const,
  },
  productTemplates: {
    all: ["product-templates"] as const,
    lists: () => [...queryKeys.productTemplates.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.productTemplates.lists(), filters] as const,
    details: () => [...queryKeys.productTemplates.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.productTemplates.details(), id] as const,
  },
  references: {
    packagingTypes: {
      all: ["references", "packagingTypes"] as const,
      list: () => [...queryKeys.references.packagingTypes.all, "list"] as const,
    },
    packagingUnits: {
      all: ["references", "packagingUnits"] as const,
      list: () => [...queryKeys.references.packagingUnits.all, "list"] as const,
    },
    paymentMethods: {
      all: ["references", "paymentMethods"] as const,
      list: () => [...queryKeys.references.paymentMethods.all, "list"] as const,
    },
    releaseForms: {
      all: ["references", "releaseForms"] as const,
      list: () => [...queryKeys.references.releaseForms.all, "list"] as const,
    },
  },
} as const;
