"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/reduced-motion";

/**
 * Types each role, holds it, deletes it, moves on. The full list is also in the
 * DOM for screen readers and for visitors without JavaScript, so nothing here
 * is the only copy of anything.
 */
export function TypedRoles({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0] ?? "");
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let role = 0;
    let n = roles[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const current = roles[role];
      if (!deleting) {
        n++;
        if (n >= current.length) {
          n = current.length;
          deleting = true;
          timer = setTimeout(step, 1900);
          setText(current.slice(0, n));
          return;
        }
      } else {
        n--;
        if (n <= 0) {
          n = 0;
          deleting = false;
          role = (role + 1) % roles.length;
          timer = setTimeout(step, 320);
          setText("");
          return;
        }
      }
      setText(current.slice(0, n));
      timer = setTimeout(step, deleting ? 34 : 62);
    };

    timer = setTimeout(step, 1600);
    return () => clearTimeout(timer);
  }, [roles, reduced]);

  return (
    <>
      <span aria-hidden className={reduced ? undefined : "caret"}>
        {text}
      </span>
      <span className="sr-only">{roles.join(", ")}</span>
    </>
  );
}
