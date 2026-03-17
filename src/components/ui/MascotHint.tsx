"use client";

import { useState } from "react";

interface Props {
  hints: string[];
  wrongAttempts: number;
}

export default function MascotHint({ hints, wrongAttempts }: Props) {
  const [open, setOpen] = useState(false);

  const currentHint = hints[Math.min(wrongAttempts, hints.length - 1)];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          className="max-w-xs rounded-xl bg-navy-700 border border-amber-400/30 p-4 shadow-lg animate-fade-in"
          role="status"
          aria-live="polite"
        >
          <p className="text-sm text-white/90 leading-relaxed">{currentHint}</p>
        </div>
      )}
      <button
        aria-label={open ? "Close hint" : "Get a hint"}
        onClick={() => setOpen(!open)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-2xl shadow-lg transition-transform hover:scale-110 active:scale-95"
      >
        {"\uD83D\uDD75\uFE0F"}
      </button>
    </div>
  );
}
