"use client";

import { useEffect, useState } from "react";
import { refreshSession } from "../../../services/http";
import { toApiError } from "../../../utils/apiError";

export default function RestoreSession() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.pathname === "/restore") {
      window.location.replace("/portal");
      return;
    }
    let active = true;
    refreshSession().then(() => {
      if (!active) return;
      window.location.reload();
    }).catch(error => {
      if (!active) return;
      const { status } = toApiError(error);
      if (status !== 401 && status !== 403) {
        setOffline(true);
        return;
      }
      const login = new URL("/login", url);
      const next = url.pathname === "/login" ? url.searchParams.get("next") : url.pathname + url.search;
      if (next) login.searchParams.set("next", next);
      login.searchParams.set("restored", "1");
      window.location.replace(login);
    });
    return () => { active = false; };
  }, []);

  return <div className="grid min-h-[50vh] place-items-center text-center">
    {offline
      ? <p role="alert">Unable to restore your session. <button className="underline" onClick={() => location.reload()}>Try again</button></p>
      : <p role="status">Restoring your session…</p>}
  </div>;
}
