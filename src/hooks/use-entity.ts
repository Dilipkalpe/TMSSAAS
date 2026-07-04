"use client";

import { useQuery } from "@tanstack/react-query";
import type { EntityConfig, PaginationParams } from "@/types";
import { getEntityEndpoint } from "@/lib/api-client";
import { getMockDetail, getMockList } from "@/lib/mock-data";

const USE_MOCK =
  process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false" &&
  !process.env.NEXT_PUBLIC_API_URL;

async function fetchList(
  config: EntityConfig,
  params: PaginationParams
) {
  if (USE_MOCK) {
    return getMockList(config, params);
  }

  const endpoint = getEntityEndpoint(config.module, config.key);
  const searchParams = new URLSearchParams({
    page: String(params.page),
    pageSize: String(params.pageSize),
  });
  if (params.search) searchParams.set("search", params.search);
  if (params.sortBy) searchParams.set("sortBy", params.sortBy);
  if (params.sortOrder) searchParams.set("sortOrder", params.sortOrder);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}${endpoint}?${searchParams}`
    );
    if (!response.ok) throw new Error("API not available");
    const json = await response.json();
    return json.data;
  } catch {
    return getMockList(config, params);
  }
}

async function fetchDetail(config: EntityConfig, id: string) {
  if (USE_MOCK) {
    return getMockDetail(config, id);
  }

  const endpoint = `${getEntityEndpoint(config.module, config.key)}/${id}`;
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`);
    if (!response.ok) throw new Error("API not available");
    const json = await response.json();
    return json.data;
  } catch {
    return getMockDetail(config, id);
  }
}

export function useEntityList(
  config: EntityConfig,
  params: PaginationParams,
  enabled = true
) {
  return useQuery({
    queryKey: [config.module, config.key, "list", params],
    queryFn: () => fetchList(config, params),
    enabled,
  });
}

export function useEntityDetail(
  config: EntityConfig,
  id: string,
  enabled = true
) {
  return useQuery({
    queryKey: [config.module, config.key, "detail", id],
    queryFn: () => fetchDetail(config, id),
    enabled: enabled && !!id,
  });
}
