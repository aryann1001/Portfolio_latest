import type { ReactNode } from "react";

type Props = {
  title: string;
  kicker?: string;
  description?: ReactNode;
};

export function SectionHeading({ title, kicker, description }: Props) {
  return (
    <div>
      {kicker ? (
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-teal-400/95">
          {kicker}
        </p>
      ) : null}
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <h2 className="font-display max-w-xl text-2xl font-bold tracking-tight md:text-3xl">
          <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-500 bg-clip-text text-transparent">
            {title}
          </span>
        </h2>
        <div
          className="h-1 w-full max-w-[120px] shrink-0 rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-violet-500 shadow-[0_0_20px_-4px_rgba(45,212,191,0.5)] sm:mb-2"
          aria-hidden
        />
      </div>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500">{description}</p>
      ) : null}
    </div>
  );
}
