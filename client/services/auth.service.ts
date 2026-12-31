"use client";

import { useQueryClient } from "@tanstack/react-query";
import { usePost } from "../hooks/useApi";
import type { ApiResponse, MessageResponse } from "../types/api";
import type { SendCodeBody, User, VerifyCodeBody } from "../types/auth";
import { afterRedirect } from "../components/ui/api-toaster";
import { ENDPOINTS } from "../utils/constant";

export const useSendCode = (onSent?: () => void) =>
  usePost<MessageResponse, SendCodeBody>(ENDPOINTS.SEND_CODE, {
    meta: { successMessage: "Verification code sent." },
    onSuccess: () => onSent?.(),
  });

export const useResendCode = useSendCode;

export function useVerifyCode(onVerified?: (user: User) => void) {
  const client = useQueryClient();
  return usePost<ApiResponse<User>, VerifyCodeBody>(ENDPOINTS.VERIFY_CODE, {
    gcTime: 0,
    meta: { successMessage: false },
    onSuccess: ({ data }) => {
      client.clear();
      afterRedirect("signedIn");
      onVerified?.(data);
    },
  });
}

export function useLogout(onSignedOut?: () => void) {
  const client = useQueryClient();
  return usePost<MessageResponse, void>(ENDPOINTS.SIGN_OUT, {
    meta: { successMessage: false },
    onSuccess: () => {
      client.clear();
      afterRedirect("signedOut");
      onSignedOut?.();
    },
  });
}
