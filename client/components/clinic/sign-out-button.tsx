"use client";

import { LogOut } from "lucide-react";
import { useLogout } from "../../services/auth.service";

export function SignOutButton() {
  const logout = useLogout(() => window.location.replace("/login"));
  return <div className="grid justify-items-center gap-4">
    <button className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--blue) hover:underline"
      disabled={logout.isPending} onClick={() => logout.mutate()}>
      <LogOut size={17} aria-hidden />{logout.isPending ? "Signing out…" : "Sign out"}
    </button>
    {logout.error && <p role="alert">{logout.error.message}</p>}
  </div>;
}
