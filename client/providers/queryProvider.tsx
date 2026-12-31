"use client";

import { AUTH_COOKIES } from "../utils/constant";
import { ApiToaster, notifyError, notifySuccess, afterRedirect } from "../components/ui/api-toaster";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";

export default function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient({
    queryCache: new QueryCache({ onError: notifyError }),
    mutationCache: new MutationCache({
      onError: notifyError,
      onSuccess: (data, _variables, _context, mutation) => {
        const message = mutation.meta?.successMessage;
        if (message === false) return;
        const apiMessage = (data as { message?: unknown } | null)?.message;
        notifySuccess(typeof message === "string" ? message :
          typeof apiMessage === "string" ? apiMessage : "Changes saved.");
      },
    }),
    defaultOptions: {
      queries: { staleTime: 60_000, refetchOnWindowFocus: false, retry: false },
      mutations: { retry: false },
    },
  }));
  useEffect(() => {
    const clear = () => {
      client.clear();
      document.cookie = AUTH_COOKIES.LOGGED_IN + "=; Max-Age=0; path=/";
      if (["/admin", "/portal", "/book"].includes(window.location.pathname)) {
        afterRedirect("expired");
        window.location.replace("/login?restored=1&next=" + encodeURIComponent(window.location.pathname + window.location.search));
      }
    };
    window.addEventListener("nivora:session-expired", clear);
    return () => window.removeEventListener("nivora:session-expired", clear);
  }, [client]);
  return <QueryClientProvider client={client}>{children}<ApiToaster /></QueryClientProvider>;
}
