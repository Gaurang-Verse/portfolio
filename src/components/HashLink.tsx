"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * A link to a section of the home page. Next.js ignores a second click on the same
 * #hash, so when the section is on this page we scroll to it ourselves.
 */
export function HashLink({ href, onClick, ...rest }: ComponentProps<typeof Link>) {
  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || typeof href !== "string" || !href.startsWith("/#")) return;
    if (window.location.pathname !== "/") return;
    const el = document.getElementById(href.slice(2));
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView();
    history.replaceState(null, "", href);
  }
  return <Link href={href} onClick={handle} {...rest} />;
}
