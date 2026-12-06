"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy, Mail } from "lucide-react";

type Props = {
  email: string;
  subject: string;
  /** "button" is the main call to action. "row" is the email line in the contact list. */
  variant?: "button" | "row";
};

/**
 * mailto: links do nothing on a computer with no mail app set up, which is common.
 * This opens a short list instead: Gmail, Outlook, the default mail app, or copy the address.
 */
export function EmailMenu({ email, subject, variant = "button" }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  const to = encodeURIComponent(email);
  const su = encodeURIComponent(subject);
  const items = [
    { label: "Open in Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}`, external: true },
    { label: "Open in Outlook", href: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${su}`, external: true },
    { label: "Open my mail app", href: `mailto:${email}?subject=${su}`, external: false },
  ];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard can be blocked. The address is shown on the page, so nothing is lost.
    }
  }

  const trigger =
    variant === "button" ? (
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`email-menu-${variant}`}
        className="btn btn-primary"
      >
        <Mail size={16} aria-hidden />
        Email me
        <ChevronDown size={16} aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    ) : (
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`email-menu-${variant}`}
        className="group flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left transition-colors hover:bg-paper"
      >
        <span>
          <span className="block font-mono text-xs uppercase tracking-[0.12em] text-muted">Email</span>
          <span className="mt-0.5 block break-words text-[0.85rem] sm:text-[0.97rem]">{email}</span>
        </span>
        <ChevronDown
          size={18}
          aria-hidden
          className={`shrink-0 text-muted transition-transform group-hover:text-accent ${open ? "rotate-180" : ""}`}
        />
      </button>
    );

  return (
    <div ref={wrap} className={variant === "button" ? "relative inline-block" : "relative"}>
      {trigger}
      {open ? (
        <div
          id={`email-menu-${variant}`}
          aria-label="Ways to email me"
          className={`copy-pop absolute left-0 z-30 w-72 max-w-[calc(100vw-2.5rem)] rounded-xl border border-rule bg-paper p-1.5 shadow-xl ${variant === "button" ? "bottom-full mb-2" : "top-full mt-2"}`}
        >
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href}
              {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] transition-colors hover:bg-paper-2"
            >
              {it.label}
              <ArrowUpRight size={16} aria-hidden className="text-muted" />
            </a>
          ))}
          <button
            type="button"
            onClick={copy}
            className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-[0.95rem] transition-colors hover:bg-paper-2"
          >
            <span aria-live="polite">{copied ? "Address copied" : "Copy the address"}</span>
            {copied ? <Check size={16} aria-hidden className="text-accent" /> : <Copy size={16} aria-hidden className="text-muted" />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
