import "server-only";

import { serverEnv } from "@/lib/env";
import { ApiError } from "./errors";

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  searchParams?: Record<string, string | number | boolean | undefined>;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
};

function buildUrl(path: string, searchParams?: RequestOptions["searchParams"]) {
  const url = new URL(path, serverEnv.EXTERNAL_API_BASE_URL);
  for (const [key, value] of Object.entries(searchParams ?? {})) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }
  return url;
}

/**
 * The only place that should ever hold EXTERNAL_API_KEY. Imported by
 * Server Components and Server Actions in src/features/**; the
 * "server-only" import above makes it a build error to pull this into a
 * "use client" bundle.
 */
export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, searchParams, cache, next } = options;

  const res = await fetch(buildUrl(path, searchParams), {
    method,
    headers: {
      Authorization: `Bearer ${serverEnv.EXTERNAL_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache,
    next,
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => undefined);
    throw new ApiError(`External API request failed: ${method} ${path}`, res.status, errorBody);
  }

  if (res.status === 204) return undefined as T;

  return res.json() as Promise<T>;
}
