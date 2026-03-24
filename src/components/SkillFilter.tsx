"use client";

import type { SkillEntry } from "@/types/portfolio";
import { useMemo, useState } from "react";

type Props = {
  skills: SkillEntry[];
};

export function SkillFilter({ skills }: Props) {
  const categories = useMemo(() => {
    const set = new Set<string>();
    skills.forEach((s) => {
      if (s.category) set.add(s.category);
    });
    return ["All", ...[...set].sort((a, b) => a.localeCompare(b))];
  }, [skills]);

  const [cat, setCat] = useState("All");

  const visible = useMemo(() => {
    if (cat === "All") return skills;
    return skills.filter((s) => s.category === cat);
  }, [skills, cat]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wide transition ${
              cat === c
                ? "chip-active border-teal-400/50"
                : "border-white/10 bg-white/[0.04] text-zinc-400 hover:border-teal-500/25 hover:text-zinc-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2.5">
        {visible.map((s, i) => (
          <span
            key={`${s.name}-${s.category ?? "x"}-${i}`}
            className="chip cursor-default hover:scale-[1.03] active:scale-[0.99]"
          >
            <span className="font-semibold text-zinc-100">{s.name}</span>
            {s.category ? (
              <span className="ml-2 text-zinc-500">{s.category}</span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}
