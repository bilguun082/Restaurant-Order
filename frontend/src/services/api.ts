import { Category, Food, Order, Table, TableStatus, OrderStatus } from "@/types";

/**
 * In browser client environments, using relative URLs ("/api/...") routes requests
 * through Next.js proxy rewrites (configured in next.config.mjs).
 * This completely eliminates CORS issues, browser private network restrictions,
 * and IPv4/IPv6 (localhost vs 127.0.0.1) mismatches.
 * In SSR / Node environments, it defaults to direct http://localhost:4000.
 */
const getBaseUrl = (): string => {
  if (typeof window !== "undefined") {
    // If user explicitly configured an absolute external URL, use it; otherwise use same-origin proxy
    return process.env.NEXT_PUBLIC_API_URL && process.env.NEXT_PUBLIC_API_URL.startsWith("http")
      ? process.env.NEXT_PUBLIC_API_URL
      : "";
  }
  return process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
};

/**
 * Standard REST request wrapper with fallback support.
 */
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const base = getBaseUrl();
  const url = `${base}${path}`;

  try {
    const res = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!res.ok) {
      let errorMessage = `Request failed with status ${res.status}`;
      try {
        const errorJson = await res.json();
        if (errorJson.error) errorMessage = errorJson.error;
      } catch {
        // Keep generic message if response body is not JSON
      }
      throw new Error(errorMessage);
    }

    return res.json();
  } catch (primaryError: any) {
    // If direct absolute fetch failed in the browser, fallback to relative proxy URL
    if (base && typeof window !== "undefined") {
      try {
        const fallbackRes = await fetch(path, {
          headers: {
            "Content-Type": "application/json",
            ...options?.headers,
          },
          ...options,
        });
        if (fallbackRes.ok) {
          return fallbackRes.json();
        }
      } catch {
        // Fall through to throw original error
      }
    }
    throw primaryError;
  }
}

export const apiService = {
  // Table operations
  getTables: () => request<Table[]>("/api/tables"),
  getTableById: (id: string) => request<Table>(`/api/tables/${id}`),
  createTable: (tableNumber: number, capacity: number) =>
    request<Table>("/api/tables", {
      method: "POST",
      body: JSON.stringify({ tableNumber, capacity }),
    }),
  updateTableStatus: (id: string, status: TableStatus) =>
    request<Table>(`/api/tables/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  // Category operations
  getCategories: () => request<Category[]>("/api/categories"),
  createCategory: (name: string, description?: string) =>
    request<Category>("/api/categories", {
      method: "POST",
      body: JSON.stringify({ name, description }),
    }),

  // Food operations
  getFoods: (params?: { categoryId?: string; isAvailable?: boolean }) => {
    const query = new URLSearchParams();
    if (params?.categoryId) query.append("categoryId", params.categoryId);
    if (params?.isAvailable !== undefined) query.append("isAvailable", String(params.isAvailable));
    const qs = query.toString() ? `?${query.toString()}` : "";
    return request<Food[]>(`/api/foods${qs}`);
  },
  getFoodById: (id: string) => request<Food>(`/api/foods/${id}`),
  createFood: (data: { name: string; price: number; categoryId: string; isAvailable?: boolean }) =>
    request<Food>("/api/foods", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateFood: (id: string, data: { name?: string; price?: number; categoryId?: string; isAvailable?: boolean }) =>
    request<Food>(`/api/foods/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteFood: (id: string) =>
    request<{ message: string; softDeleted: boolean; food?: Food }>(`/api/foods/${id}`, {
      method: "DELETE",
    }),

  // Order operations
  getOrders: (params?: { status?: OrderStatus; tableId?: string }) => {
    const query = new URLSearchParams();
    if (params?.status) query.append("status", params.status);
    if (params?.tableId) query.append("tableId", params.tableId);
    const qs = query.toString() ? `?${query.toString()}` : "";
    return request<Order[]>(`/api/orders${qs}`);
  },
  getOrderById: (id: string) => request<Order>(`/api/orders/${id}`),
  createOrder: (data: {
    tableId: string;
    guestName?: string;
    guestPhone?: string;
    items: Array<{ foodId: string; quantity: number; notes?: string }>;
  }) =>
    request<Order>("/api/orders", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateOrder: (
    id: string,
    data: {
      status?: OrderStatus;
      items?: Array<{ foodId: string; quantity: number; notes?: string }>;
    }
  ) =>
    request<Order>(`/api/orders/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  closeOrder: (id: string) =>
    request<{ message: string; order: Order }>(`/api/orders/${id}/close`, {
      method: "POST",
    }),

  // System health
  checkHealth: () => request<{ status: string; database: string }>("/api/health"),
};
