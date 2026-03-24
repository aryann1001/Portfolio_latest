"use client";

import type { ProjectEntry } from "@/types/portfolio";
import { useMemo, useState } from "react";

type Props = {
  projects: ProjectEntry[];
};

function inputClasses(active: boolean) {
  return active
    ? "border-teal-500/45 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 text-teal-100"
    : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-teal-500/25 hover:bg-white/[0.06]";
}

export function ProjectsSection({ projects }: Props) {
  const [query, setQuery] = useState("");
  const [techFilter, setTechFilter] = useState<string | null>(null);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (showFeaturedOnly && !p.featured) return false;
      if (techFilter && !p.tech.includes(techFilter)) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.description} ${p.tech.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [projects, query, techFilter, showFeaturedOnly]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl glass-panel p-5 md:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="project-search" className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-teal-400/90">
              Search projects
            </label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                id="project-search"
                type="search"
                placeholder="Name, stack, keyword…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-zinc-950/60 py-3.5 pl-11 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none ring-0 transition focus:border-teal-500/40 focus:bg-zinc-950/80 focus:shadow-[0_0_0_3px_rgba(45,212,191,0.12)]"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowFeaturedOnly((v) => !v)}
            className={`shrink-0 rounded-2xl border px-5 py-3.5 text-sm font-semibold transition ${inputClasses(showFeaturedOnly)}`}
          >
            {showFeaturedOnly ? "★ Featured only" : "Show featured only"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTechFilter(null)}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            techFilter === null ? "chip-active" : "border-white/10 bg-white/[0.04] text-zinc-400 hover:border-teal-500/30 hover:text-zinc-200"
          }`}
        >
          All stacks
        </button>
        {allTech.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTechFilter(techFilter === t ? null : t)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              techFilter === t ? "chip-active" : "border-white/10 bg-white/[0.04] text-zinc-400 hover:border-teal-500/30 hover:text-zinc-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <p className="font-medium text-sm text-zinc-500">
        <span className="text-teal-400/90">{filtered.length}</span> of {projects.length} project
        {projects.length === 1 ? "" : "s"}
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-zinc-900/90 to-zinc-950 p-[1px] shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="relative h-full rounded-2xl bg-zinc-950/90 p-6">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/50 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-white transition group-hover:text-teal-100">
                  {project.title}
                </h3>
                {project.date ? (
                  <span className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    {project.date}
                  </span>
                ) : null}
              </div>
              {project.featured ? (
                <span className="mt-3 inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-teal-500/20 to-violet-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-200">
                  <span aria-hidden>✦</span> Featured
                </span>
              ) : null}
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] font-medium text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="relative mt-5 flex flex-wrap gap-4 border-t border-white/[0.06] pt-5">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-teal-400 transition hover:text-teal-300"
                  >
                    Code
                    <span aria-hidden className="transition group-hover/link:translate-x-0.5">
                      →
                    </span>
                  </a>
                ) : null}
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
                  >
                    Live demo
                    <span aria-hidden className="transition group-hover/link:translate-x-0.5">
                      →
                    </span>
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-teal-500/25 bg-teal-500/[0.03] py-14 text-center text-sm font-medium text-zinc-400">
          No matches — try clearing search or stack filters.
        </p>
      ) : null}
    </div>
  );
}
