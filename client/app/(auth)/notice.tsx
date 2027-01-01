"use client";

import { useId, useRef, type ReactNode } from "react";

export function AuthNotice({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  return <>
    <button type="button" aria-haspopup="dialog" className="min-h-11 hover:underline" onClick={() => dialog.current?.showModal()}>{title}</button>
    <dialog ref={dialog} aria-labelledby={id} className="m-auto w-[min(90%,28rem)] rounded-3xl bg-(--surface) p-6 text-base text-(--ink) backdrop:bg-black/45">
      <h2 id={id} className="font-heading text-2xl font-semibold">{title}</h2>
      <p className="my-5 leading-relaxed">{children}</p>
      <form method="dialog"><button className="action-primary">Close</button></form>
    </dialog>
  </>;
}
