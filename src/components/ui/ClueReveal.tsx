"use client";

import { useRef, useEffect } from "react";
import { Clue } from "@/lib/types";

interface Props {
  clue: Clue;
  narrative: string;
  onDismiss: () => void;
}

export default function ClueReveal({ clue, narrative, onDismiss }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 animate-fade-in"
      role="dialog"
      aria-label="Clue revealed"
    >
      <div className="w-full max-w-md space-y-6 text-center">
        {/* Banner */}
        <h2 className="text-3xl font-bold tracking-wider text-amber-400">
          CLUE FOUND
        </h2>

        {/* Clue card */}
        <div className="rounded-xl bg-navy-800 border border-amber-400/30 p-6 space-y-3">
          <div className="text-4xl">{clue.icon}</div>
          <h3 className="text-xl font-bold text-white">{clue.title}</h3>
          <p className="text-sm text-white/70 leading-relaxed">{clue.description}</p>
        </div>

        {/* Narrative outro */}
        <p className="text-sm text-white/60 leading-relaxed italic">{narrative}</p>

        {/* Continue button */}
        <button
          ref={buttonRef}
          aria-label="Continue to next chapter"
          onClick={onDismiss}
          className="rounded-full bg-amber-400 px-8 py-3 text-lg font-bold text-navy-900 transition-transform hover:scale-105 active:scale-95"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
