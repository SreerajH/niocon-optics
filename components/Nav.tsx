"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "./Wordmark";
import { WHATSAPP_URL } from "@/lib/constants";

const ANCHORS = [
  { href: "#collection", label: "Collection" },
  { href: "#services", label: "Services" },
  { href: "#heritage", label: "Heritage" },
  { href: "#visit", label: "Visit" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled
          ? "bg-ivory/90 backdrop-blur-md shadow-[0_1px_0_rgba(176,133,66,0.25)]"
          : "bg-ivory/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10 md:py-4">
        <div className="flex items-center gap-4">
          <Wordmark />
          <span className="hidden h-6 w-px bg-brass/40 md:block" />
          <span className="hidden font-display text-xs uppercase tracking-crest text-brass md:inline">
            Est. 1936
          </span>
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          {ANCHORS.map((a) => (
            <a
              key={a.href}
              href={a.href}
              className="font-body text-sm text-ink/75 transition hover:text-oxblood"
            >
              {a.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-oxblood px-5 py-2.5 font-body text-sm text-ivory shadow-card transition hover:bg-oxblood-deep"
          >
            Book a free eye check-up
          </a>
        </nav>

        <button
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden rounded-md border border-brass/40 px-3 py-2 text-oxblood"
        >
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
            <path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-brass/20 bg-ivory lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3">
            {ANCHORS.map((a) => (
              <a
                key={a.href}
                href={a.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 font-body text-ink/80 hover:bg-parchment"
              >
                {a.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-full bg-oxblood px-5 py-2.5 text-center font-body text-sm text-ivory"
            >
              Book a free eye check-up
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
