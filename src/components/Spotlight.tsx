"use client";

import { useEffect } from "react";

/**
 * Keeps --mx/--my on every .spot element under the cursor, which the CSS turns
 * into a soft light that follows the pointer. One listener for the whole page,
 * and it does nothing on touch devices or when motion is reduced.
 */
export function Spotlight() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    let queued = false;
    let lastX = 0;
    let lastY = 0;

    function paint() {
      queued = false;
      const el = document.elementFromPoint(lastX, lastY)?.closest<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${lastX - r.left}px`);
      el.style.setProperty("--my", `${lastY - r.top}px`);
    }

    function onMove(e: PointerEvent) {
      lastX = e.clientX;
      lastY = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(paint);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
