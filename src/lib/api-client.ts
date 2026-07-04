import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public errors?: Record<string, string[]>
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new ApiError(
      error.message ?? "An error occurred",
      response.status,
      error.errors
    );
  }

  return response.json();
}

export const apiClient = {
  get: <T>(endpoint: string) => request<ApiResponse<T>>(endpoint),

  getPaginated: <T>(endpoint: string, params: PaginationParams) => {
    const searchParams = new URLSearchParams();
    searchParams.set("page", String(params.page));
    searchParams.set("pageSize", String(params.pageSize));
    if (params.sortBy) searchParams.set("sortBy", params.sortBy);
    if (params.sortOrder) searchParams.set("sortOrder", params.sortOrder);
    if (params.search) searchParams.set("search", params.search);
    if (params.filters) {
      Object.entries(params.filters).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          searchParams.set(`filter[${key}]`, String(value));
        }
      });
    }
    return request<ApiResponse<PaginatedResponse<T>>>(
      `${endpoint}?${searchParams.toString()}`
    );
  },

  post: <T>(endpoint: string, data: unknown) =>
    request<ApiResponse<T>>(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  put: <T>(endpoint: string, data: unknown) =>
    request<ApiResponse<T>>(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  patch: <T>(endpoint: string, data: unknown) =>
    request<ApiResponse<T>>(endpoint, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  delete: <T>(endpoint: string) =>
    request<ApiResponse<T>>(endpoint, { method: "DELETE" }),
};

export function getEntityEndpoint(module: string, entity: string): string {
  return `/api/v1/${module}/${entity}`;
}

export function getEntityByIdEndpoint(
  module: string,
  entity: string,
  id: string
): string {
  return `/api/v1/${module}/${entity}/${id}`;
}
