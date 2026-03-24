"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  const onScroll = useCallback(() => {
    const sections = NAV.map((n) => n.href.slice(1));
    const mid = window.scrollY + window.innerHeight * 0.25;
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const el = document.getElementById(sections[i]);
      if (el && el.offsetTop <= mid) {
        setActive(`#${sections[i]}`);
        return;
      }
    }
    setActive("");
  }, []);

  useEffect(() => {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-zinc-950/70 backdrop-blur-xl backdrop-saturate-150">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-400/25 to-transparent"
        aria-hidden
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-10">
        <Link
          href="#"
          className="group flex items-center gap-2 font-display text-sm font-bold tracking-tight text-white"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 text-sm font-extrabold text-zinc-950 shadow-glow transition group-hover:brightness-110">
            AS
          </span>
          <span className="hidden text-zinc-400 sm:inline">Portfolio</span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-1 md:flex" aria-label="Primary">
          {NAV.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                active === href
                  ? "bg-gradient-to-r from-teal-500/25 to-emerald-500/15 text-teal-100 shadow-inner"
                  : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-zinc-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-white/[0.06] bg-zinc-950/95 backdrop-blur-xl md:hidden ${open ? "block" : "hidden"}`}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {NAV.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-white"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
