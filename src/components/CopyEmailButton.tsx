"use client";

import { useState } from "react";

type Props = {
  email: string;
};

export function CopyEmailButton({ email }: Props) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      window.setTimeout(() => setDone(false), 2000);
    } catch {
      setDone(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:border-teal-400/40 hover:bg-teal-500/10 hover:shadow-glow active:scale-[0.98] sm:min-w-[10rem]"
    >
      <svg className="h-4 w-4 text-teal-300/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        {done ? (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        )}
      </svg>
      {done ? "Copied!" : "Copy email"}
    </button>
  );
}
