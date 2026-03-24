"use client";

import type { ExperienceEntry } from "@/types/portfolio";
import { useState } from "react";

type Props = {
  items: ExperienceEntry[];
};

export function ExperienceAccordion({ items }: Props) {
  const [openId, setOpenId] = useState<string | null>(
    items[0] ? `${items[0].company}-${items[0].period}` : null
  );

  return (
    <div className="relative space-y-4 md:pl-2">
      <div
        className="pointer-events-none absolute left-[7px] top-3 hidden h-[calc(100%-1.25rem)] w-px bg-gradient-to-b from-teal-400/55 via-violet-400/25 to-transparent md:block"
        aria-hidden
      />
      {items.map((item) => {
        const id = `${item.company}-${item.period}`;
        const open = openId === id;
        return (
          <div
            key={id}
            className={`relative overflow-hidden rounded-2xl border transition duration-300 md:ml-4 ${
              open
                ? "border-teal-500/35 bg-gradient-to-br from-teal-500/[0.08] via-zinc-900/80 to-zinc-950 shadow-glow"
                : "border-white/[0.07] bg-zinc-900/40 hover:border-white/12 hover:bg-zinc-900/60"
            }`}
          >
            <span
              className={`absolute -left-[13px] top-7 hidden h-2.5 w-2.5 rounded-full border-2 md:block ${
                open
                  ? "border-teal-400 bg-teal-400 shadow-[0_0_12px_#2dd4bf]"
                  : "border-zinc-500 bg-zinc-950"
              }`}
              aria-hidden
            />
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : id)}
              className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition hover:bg-white/[0.02]"
            >
              <div>
                <p className="font-display font-bold text-white">
                  {item.title}
                  <span className="font-medium text-zinc-500"> · {item.company}</span>
                </p>
                <p className="mt-1.5 text-sm text-zinc-500">
                  {item.period}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
              </div>
              <span
                className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-zinc-400 transition ${
                  open
                    ? "rotate-180 border-teal-500/40 bg-teal-500/10 text-teal-200"
                    : "border-white/10 bg-white/[0.04]"
                }`}
                aria-hidden
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <ul className="space-y-3 border-t border-white/[0.06] px-5 py-5 pl-8 text-sm leading-relaxed text-zinc-300 md:pl-9">
                  {item.bullets.map((b) => (
                    <li key={b} className="relative pl-4">
                      <span className="absolute left-0 top-2 h-1 w-1 rounded-full bg-teal-400/80" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
