"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";

    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage can be blocked; the theme still changes for this visit */
      }
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof document.startViewTransition !== "function") {
      apply();
      return;
    }

    // Expand the new theme from the button as a circle.
    const rect = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--tx", `${rect.left + rect.width / 2}px`);
    root.style.setProperty("--ty", `${rect.top + rect.height / 2}px`);
    document.startViewTransition(apply);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule text-ink transition-[background-color,transform] duration-300 hover:bg-paper-2 active:scale-90"
    >
      <Moon size={18} aria-hidden className="dark:hidden" />
      <Sun size={18} aria-hidden className="hidden dark:block" />
    </button>
  );
}
