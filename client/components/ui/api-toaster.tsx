"use client";

import { useEffect, useState } from "react";
import { CircleCheck, CircleAlert, X } from "lucide-react";
import { create } from "zustand";
import { toApiError } from "../../utils/apiError";

type Notice = { message: string; error: boolean };
const useNotice = create<{ current: Notice | null }>(() => ({ current: null }));
const flashKey = "nivora.notice";
const messages = {
  signedIn: "You're signed in.",
  signedOut: "You've signed out.",
  expired: "Your session expired. Please sign in again.",
};

function show(message: string, error = false) {
  if (typeof window !== "undefined") useNotice.setState({ current: { message, error } });
}

export function notifySuccess(message: string) {
  show(message);
}

export function notifyError(error: unknown) {
  show(toApiError(error).message, true);
}

// Only store a fixed event name across authentication redirects.
export function afterRedirect(event: keyof typeof messages) {
  try {
    sessionStorage.setItem(flashKey, event);
  } catch {
    show(messages[event], event === "expired");
  }
}

function dismiss() {
  useNotice.setState({ current: null });
}

export function ApiToaster() {
  const notice = useNotice(state => state.current);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    try {
      const event = sessionStorage.getItem(flashKey);
      sessionStorage.removeItem(flashKey);
      if (event === "signedIn" || event === "signedOut" || event === "expired") {
        show(messages[event], event === "expired");
      }
    } catch { /* Storage is optional. */ }
  }, []);
  useEffect(() => {
    if (!notice || paused) return;
    const timer = window.setTimeout(dismiss, notice.error ? 6000 : 3500);
    return () => window.clearTimeout(timer);
  }, [notice, paused]);
  if (!notice) return null;

  const Icon = notice.error ? CircleAlert : CircleCheck;
  const colors = notice.error
    ? "border-(--bubble-border) bg-(--warm-tint) text-(--ink)"
    : "border-green-800 bg-green-700 text-white [--control-surface:#0002]";
  return <div data-api-toast className={`fixed inset-x-4 top-[calc(var(--nav-height)+8px)] z-[100] mx-auto flex max-w-sm items-center gap-3 rounded-2xl border py-2 pr-2 pl-4 shadow-(--shadow-lift) motion-safe:animate-settle ${colors}`}
    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
    onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
    <Icon aria-hidden size={21} className={notice.error ? "shrink-0 text-[light-dark(#a32828,#ffbaba)]" : "shrink-0"} />
    <p role={notice.error ? "alert" : "status"} className="flex-1 text-sm font-semibold wrap-anywhere">{notice.message}</p>
    <button type="button" aria-label="Dismiss notification" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-(--control-surface)"
      onClick={() => { setPaused(false); dismiss(); }}><X size={18} aria-hidden /></button>
  </div>;
}
