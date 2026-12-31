"use client";

import { useGet, usePut, useDelete } from "../hooks/useApi";
import type { Visit } from "../components/clinic/visit";
import type { ApiResponse } from "../types/api";

const current = "/visits/current";
export function useVisit() {
  const query = useGet<ApiResponse<Visit | null>>(current, {}, { gcTime: 0, staleTime: 0 });
  const update = usePut<ApiResponse<Visit>, Visit>(current, { invalidate: {}, meta: { successMessage: "Visit request saved." }, gcTime: 0 });
  const cancel = useDelete<ApiResponse<null>>(current, { invalidate: {}, meta: { successMessage: "Cancellation successful." }, gcTime: 0 });
  const pending = update.isPending || cancel.isPending;
  const error = query.error ?? update.error ?? cancel.error;
  async function save(visit: Visit | null) {
    if (pending || query.isError) return false;
    try {
      if (visit) await update.mutateAsync({ payload: visit });
      else await cancel.mutateAsync();
      return true;
    } catch {
      return false;
    }
  }
  return {
    visit: query.data?.data ?? null, ready: !query.isPending, loadFailed: query.isError,
    error: error?.message ?? "", pending, save,
  };
}
