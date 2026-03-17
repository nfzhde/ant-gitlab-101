"use client";

import { useState } from "react";
import { PuzzleSolveElement, Clue } from "@/lib/types";

interface Props {
  elements: PuzzleSolveElement[];
  clues: Clue[];
  onSolved: () => void;
  onWrongAttempt: () => void;
}

export default function PuzzleSolve({ elements, clues, onSolved, onWrongAttempt }: Props) {
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [disabledIds, setDisabledIds] = useState<Set<string>>(new Set());
  const [correctId, setCorrectId] = useState<string | null>(null);

  function handleClick(el: PuzzleSolveElement) {
    if (disabledIds.has(el.id) || correctId) return;

    if (el.isCorrect) {
      setCorrectId(el.id);
      onSolved();
    } else {
      setShakingId(el.id);
      setDisabledIds((prev) => new Set(prev).add(el.id));
      onWrongAttempt();
      setTimeout(() => setShakingId(null), 300);
    }
  }

  return (
    <div className="space-y-6">
      {/* Collected clues summary */}
      {clues.length > 0 && (
        <div className="rounded-lg bg-white/5 border border-white/10 p-4">
          <h3 className="text-sm font-semibold text-amber-400 mb-3">Collected Clues</h3>
          <div className="grid gap-2">
            {clues.map((clue, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-white/70">
                <span>{clue.icon}</span>
                <div>
                  <span className="font-medium text-white/90">{clue.title}:</span>{" "}
                  {clue.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Conclusion options */}
      <div className="space-y-3" role="list" aria-label="Conclusion options">
        {elements.map((el) => (
          <button
            key={el.id}
            role="listitem"
            aria-label={el.text}
            disabled={disabledIds.has(el.id) || correctId !== null}
            onClick={() => handleClick(el)}
            className={`w-full rounded-lg border p-4 text-left text-sm leading-relaxed transition-all duration-200 ${
              correctId === el.id
                ? "border-green-400/40 bg-green-900/30 text-green-300"
                : disabledIds.has(el.id)
                ? "border-white/5 bg-white/2 text-white/30 cursor-not-allowed"
                : "border-white/10 bg-white/5 text-white/80 hover:border-white/30"
            } ${shakingId === el.id ? "animate-shake" : ""}`}
          >
            {el.text}
          </button>
        ))}
      </div>
    </div>
  );
}
