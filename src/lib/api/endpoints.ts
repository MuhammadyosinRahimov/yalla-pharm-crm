export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const endpoints = {
  auth: {
    login: "/api/login",
    logout: "/api/logout",
    refresh: "/api/refresh",
    me: "/api/me",
  },

  users: {
    list: "/user",
    byId: (id: string) => `/user/${id}`,
    create: "/user",
    update: "/user/update",
    delete: (id: string) => `/user/${id}`,
  },

  clients: {
    list: "/api/clients",
    byId: (id: string) => `/api/clients/${id}`,
    create: "/api/clients",
    update: "/api/clients/update",
    delete: (id: string) => `/api/clients/${id}`,
  },

  orders: {
    list: "/api/orders",
    byId: (id: string, state?: number) =>
      `/api/orders/${id}${state !== undefined ? `/${state}` : ""}`,
    byState: (state: number, count: number, search?: string) =>
      `/api/orders/by-state/${state}/${count}${search ? `/${search}` : ""}`,
    byClientId: (clientId: string) => `/api/orders/by-client/${clientId}`,
    create: "/api/orders",
    consulting: "/api/orders/consulting",
    inSearch: (id: string) => `/api/orders/insearch/${id}`,
    waitingClient: (id: string) => `/api/orders/waiting-client/${id}`,
    placement: (id: string) => `/api/orders/placement/${id}`,
    delivered: (id: string) => `/api/orders/delivered/${id}`,
    cancellation: (id: string) => `/api/orders/cancellation/${id}`,
    rejection: (id: string) => `/api/orders/rejection/${id}`,
    returnFromRejection: (id: string) => `/api/orders/return-from-rejection/${id}`,
    returnProducts: (id: string) => `/api/orders/return-products/${id}`,
    updateState: "/api/orders/update-state",
    delete: (id: string) => `/api/orders/${id}`,
    pharmacyOrders: (id: string) => `/api/orders/pharmacy-orders/${id}`,
    orderNumber: (id: string) => `/api/orders/order-number/${id}`,
  },

  products: {
    list: "/api/product",
    byId: (id: string) => `/api/product/${id}`,
    create: "/api/product",
    update: "/api/product/update",
    delete: (id: string) => `/api/product/${id}`,
    search: "/api/product/search",
    byPharmacy: (pharmacy: string, id: string) => `/api/product/${pharmacy}/${id}`,
  },

  pharmacies: {
    list: "/api/pharmacy",
    byId: (id: string) => `/api/pharmacy/${id}`,
    create: "/api/pharmacy",
    update: "/api/pharmacy/update",
    delete: (id: string) => `/api/pharmacy/${id}`,
  },

  packagingTypes: {
    list: "/api/packagingType",
    byId: (id: string) => `/api/packagingType/${id}`,
    create: "/api/packagingType",
    update: "/api/packagingType/update",
    delete: (id: string) => `/api/packagingType/${id}`,
  },

  packagingUnits: {
    list: "/api/packagingUnit",
    byId: (id: string) => `/api/packagingUnit/${id}`,
    create: "/api/packagingUnit",
    update: "/api/packagingUnit/update",
    delete: (id: string) => `/api/packagingUnit/${id}`,
  },

  paymentMethods: {
    list: "/api/paymentMethod",
    byId: (id: string) => `/api/paymentMethod/${id}`,
    create: "/api/paymentMethod",
    update: "/api/paymentMethod/update",
    delete: (id: string) => `/api/paymentMethod/${id}`,
  },

  releaseForms: {
    list: "/api/releaseForm",
    byId: (id: string) => `/api/releaseForm/${id}`,
    create: "/api/releaseForm",
    update: "/api/releaseForm/update",
    delete: (id: string) => `/api/releaseForm/${id}`,
  },

  productTemplates: {
    list: "/api/productTemplate",
    byId: (id: string) => `/api/productTemplate/${id}`,
    create: "/api/productTemplate",
    update: "/api/productTemplate/update",
    delete: (id: string) => `/api/productTemplate/${id}`,
    uploadImage: "/api/productTemplate/image",
  },

  units: {
    list: "/api/packagingUnit",
    byId: (id: string | number) => `/api/packagingUnit/${id}`,
    create: "/api/packagingUnit",
    update: "/api/packagingUnit/update",
    delete: (id: string | number) => `/api/packagingUnit/${id}`,
  },

  // Product template reference data
  categories: {
    list: "/api/category",
    byId: (id: string) => `/api/category/${id}`,
    create: "/api/category",
    update: "/api/category/update",
    delete: (id: string) => `/api/category/${id}`,
  },

  forWhom: {
    list: "/api/forWhom",
    byId: (id: string) => `/api/forWhom/${id}`,
    create: "/api/forWhom",
    update: "/api/forWhom/update",
    delete: (id: string) => `/api/forWhom/${id}`,
  },

  applicationMethods: {
    list: "/api/applicationMethod",
    byId: (id: string) => `/api/applicationMethod/${id}`,
    create: "/api/applicationMethod",
    update: "/api/applicationMethod/update",
    delete: (id: string) => `/api/applicationMethod/${id}`,
  },

  organsAndSystems: {
    list: "/api/organsAndSystem",
    byId: (id: string) => `/api/organsAndSystem/${id}`,
    create: "/api/organsAndSystem",
    update: "/api/organsAndSystem/update",
    delete: (id: string) => `/api/organsAndSystem/${id}`,
  },

  packagingMaterials: {
    list: "/api/packagingMaterial",
    byId: (id: string) => `/api/packagingMaterial/${id}`,
    create: "/api/packagingMaterial",
    update: "/api/packagingMaterial/update",
    delete: (id: string) => `/api/packagingMaterial/${id}`,
  },

  preparationColors: {
    list: "/api/preparationColor",
    byId: (id: string) => `/api/preparationColor/${id}`,
    create: "/api/preparationColor",
    update: "/api/preparationColor/update",
    delete: (id: string) => `/api/preparationColor/${id}`,
  },

  preparationMaterials: {
    list: "/api/preparationMaterial",
    byId: (id: string) => `/api/preparationMaterial/${id}`,
    create: "/api/preparationMaterial",
    update: "/api/preparationMaterial/update",
    delete: (id: string) => `/api/preparationMaterial/${id}`,
  },

  scopeOfApplications: {
    list: "/api/scopeOfApplication",
    byId: (id: string) => `/api/scopeOfApplication/${id}`,
    create: "/api/scopeOfApplication",
    update: "/api/scopeOfApplication/update",
    delete: (id: string) => `/api/scopeOfApplication/${id}`,
  },

  timeOfApplications: {
    list: "/api/timeOfApplication",
    byId: (id: string) => `/api/timeOfApplication/${id}`,
    create: "/api/timeOfApplication",
    update: "/api/timeOfApplication/update",
    delete: (id: string) => `/api/timeOfApplication/${id}`,
  },
} as const;
