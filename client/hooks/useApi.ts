"use client";

import { useMutation, useQuery, type UseMutationOptions, type UseQueryOptions } from "@tanstack/react-query";
import { invalidate, type Invalidation } from "../utils/cache";
import http from "../services/http";
import type { ID, ListParams } from "../types/api";
import type { ApiError } from "../utils/apiError";

type RequestOptions = { skipAuthRefresh?: boolean; errorFallback?: string };
type GetOptions<T, D> = RequestOptions & Omit<UseQueryOptions<T, ApiError, D>, "queryFn" | "queryKey"> & {
  queryKey?: readonly unknown[];
};
type MutationOptions<T, D> = RequestOptions & Omit<UseMutationOptions<T, ApiError, D>, "mutationFn"> & {
  invalidate?: Invalidation | ((data: T, variables: D) => Invalidation);
};
export interface UpdateVariables<D> { id?: ID; payload?: D }

function withId(url: string, id?: ID | void) {
  if (id === undefined || id === "") return url;
  if (id === "." || id === "..") throw new TypeError("Invalid resource ID");
  return url + "/" + encodeURIComponent(String(id));
}

export function useGet<T = unknown, D = T>(endpoint: string, params: ListParams = {}, options: GetOptions<T, D> = {}) {
  const { skipAuthRefresh, errorFallback, queryKey = [endpoint, params], ...query } = options;
  return useQuery<T, ApiError, D>({
    ...query, queryKey,
    queryFn: async ({ signal }) => (await http.get<T>(endpoint, { params, signal, skipAuthRefresh, errorFallback })).data,
  });
}

function useWrite<T, D>(endpoint: string, method: "post" | "put" | "patch" | "delete", options: MutationOptions<T, D>,
  prepare: (variables: D) => { url: string; data?: unknown }) {
  const { skipAuthRefresh, errorFallback, invalidate: policy, onSuccess, ...mutation } = options;
  return useMutation<T, ApiError, D>({
    ...mutation,
    async onSuccess(data, variables, result, context) {
      if (policy) {
        const targets = typeof policy === "function" ? policy(data, variables) : policy;
        await invalidate(context.client, endpoint, targets, async tags => {
          const { revalidateAction } = await import("../actions/revalidate");
          await revalidateAction(tags);
        });
      }
      return onSuccess?.(data, variables, result, context);
    },
    mutationFn: async variables => (await http.request<T>({
      ...prepare(variables), method, skipAuthRefresh, errorFallback,
    })).data,
  });
}

export const usePost = <T = unknown, D = unknown>(url: string, options: MutationOptions<T, D> = {}) =>
  useWrite(url, "post", options, data => ({ url, data }));

export const usePut = <T = unknown, D = unknown>(url: string, options: MutationOptions<T, UpdateVariables<D>> = {}) =>
  useWrite(url, "put", options, ({ id, payload }) => ({ url: withId(url, id), data: payload }));

export const usePatch = <T = unknown, D = unknown>(url: string, options: MutationOptions<T, UpdateVariables<D>> = {}) =>
  useWrite(url, "patch", options, ({ id, payload }) => ({ url: withId(url, id), data: payload }));

export const useDelete = <T = unknown>(url: string, options: MutationOptions<T, ID | void> = {}) =>
  useWrite(url, "delete", options, id => ({ url: withId(url, id) }));
