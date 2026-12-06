"use client";

import Link from "next/link";
import { HashLink } from "./HashLink";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "./Container";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#expertise", label: "Skills" },
  { href: "/#method", label: "Method" },
  { href: "/#experience", label: "Experience" },
  { href: "/#research", label: "Research" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Scrollspy: the section filling most of the screen owns the nav underline.
  useEffect(() => {
    const ids = NAV.map((n) => n.href.split("#")[1]);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.intersectionRatio);
        let best: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of seen) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = id;
          }
        }
        setActive(bestRatio > 0.05 ? best : null);
      },
      { threshold: [0, 0.05, 0.25, 0.5, 0.75, 1], rootMargin: "-64px 0px -40% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-xl">
      <div
        aria-hidden
        className="scroll-progress absolute bottom-[-1px] left-0 h-[2px] w-full bg-gradient-to-r from-sig-1 via-sig-2 to-sig-3"
      />
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-serif text-lg tracking-tight" onClick={() => setOpen(false)}>
          Gaurang Kumbhar
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => {
            const id = item.href.split("#")[1];
            const isActive = active === id;
            return (
              <HashLink
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`nav-link text-sm transition-colors ${isActive ? "is-active text-ink" : "text-muted hover:text-ink"}`}
              >
                {item.label}
              </HashLink>
            );
          })}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule"
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </Container>

      {open ? (
        <nav id="mobile-nav" aria-label="Primary mobile" className="border-t border-rule bg-paper md:hidden">
          <Container className="flex flex-col py-2">
            {NAV.map((item) => (
              <HashLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-rule py-3 text-base last:border-b-0"
              >
                {item.label}
              </HashLink>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
