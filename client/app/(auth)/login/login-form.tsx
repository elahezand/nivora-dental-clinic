"use client";

import { useState } from "react";
import { ArrowRight, Smartphone, MessageSquareText } from "lucide-react";
import { useSendCode, useVerifyCode } from "../../../services/auth.service";

export function LoginForm() {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const send = useSendCode(() => setSent(true));
  const verify = useVerifyCode(() => window.location.reload());
  const pending = send.isPending || verify.isPending;
  const error = verify.error ?? send.error;
  const Icon = sent ? MessageSquareText : Smartphone;

  return <form className="grid min-w-0 gap-5" onSubmit={event => {
    event.preventDefault();
    if (pending) return;
    if (sent) verify.mutate({ phone, code: String(new FormData(event.currentTarget).get("code")) });
    else send.mutate({ phone });
  }}>
    <div className="mb-1 text-center">
      <h1 id="login-title" className="font-heading text-[clamp(34px,4vw,48px)] text-balance leading-tight font-semibold tracking-tight">{sent ? "Check your phone" : "Sign in"}</h1>
      <p id="login-hint" className="mx-auto mt-3 max-w-[32ch] text-balance leading-relaxed text-(--muted)">
        {sent ? "Enter the six-digit code sent to " + phone + "." : "We’ll text you a code to sign in or create your account."}
      </p>
    </div>
    <label className="grid min-w-0 gap-2 text-sm font-semibold">
      {sent ? "Six-digit code" : "Mobile number"}
      <span className="flex items-center gap-3 rounded-xl border border-(--rule) bg-(--page) px-4 focus-within:ring-2 focus-within:ring-(--blue)">
        <Icon size={20} aria-hidden className="shrink-0 text-(--blue)" />
        <input key={String(sent)} required autoFocus={sent} aria-describedby="login-hint"
          className="min-h-14 min-w-0 flex-1 bg-transparent text-base font-normal outline-none"
          name={sent ? "code" : "phone"} type={sent ? "text" : "tel"}
          inputMode={sent ? "numeric" : "tel"} autoComplete={sent ? "one-time-code" : "tel"}
          defaultValue={sent ? "" : phone} pattern={sent ? "[0-9]{6}" : undefined}
          maxLength={sent ? 6 : 32} readOnly={pending}
          onChange={event => { if (!sent) setPhone(event.target.value); }} />
      </span>
    </label>
    {error && <p className="text-sm text-[light-dark(#a32828,#ffbaba)]">{error.message}</p>}
    <button disabled={pending} className="action-primary min-h-13 w-full disabled:opacity-60">
      {pending ? "Please wait…" : sent ? "Verify code" : "Send code"}
      <ArrowRight size={18} aria-hidden />
    </button>
    {sent && <button type="button" disabled={pending} className="text-sm font-semibold text-(--blue) underline" onClick={() => {
      verify.reset();
      setSent(false);
    }}>Change number or request another code</button>}
  </form>;
}
