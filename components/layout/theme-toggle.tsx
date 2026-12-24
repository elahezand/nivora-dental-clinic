"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const storageKey = "dentart-theme";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    function syncTheme() {
      let savedTheme: string | null = null;
      try {
        savedTheme = window.localStorage.getItem(storageKey);
      } catch {
        savedTheme = document.documentElement.dataset.theme ?? null;
      }

      if (savedTheme === "light" || savedTheme === "dark") {
        document.documentElement.dataset.theme = savedTheme;
        setDark(savedTheme === "dark");
      } else {
        delete document.documentElement.dataset.theme;
        setDark(preference.matches);
      }
    }

    syncTheme();
    preference.addEventListener("change", syncTheme);
    window.addEventListener("storage", syncTheme);
    return () => {
      preference.removeEventListener("change", syncTheme);
      window.removeEventListener("storage", syncTheme);
    };
  }, []);

  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(theme === "dark");
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch {
      // The current page can still use the chosen theme.
    }
  }

  return <button type="button" className="theme-toggle motion-safe:transition-[background-color,color,transform] motion-safe:duration-[220ms]
    motion-safe:[&_svg]:transition-transform motion-safe:[&_svg]:duration-400 motion-safe:hover:[&_svg]:rotate-[24deg]
    grid place-items-center shrink-0 w-10.5 h-10.5 border border-(--rule) rounded-full
    text-(--blue) bg-(--surface) hover:bg-(--control-surface)" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
    {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
  </button>;
}
