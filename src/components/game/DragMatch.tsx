"use client";

import { useState, useMemo } from "react";
import { DragMatchElement } from "@/lib/types";

interface Props {
  elements: DragMatchElement[];
  onSolved: () => void;
  onWrongAttempt: () => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function DragMatch({ elements, onSolved, onWrongAttempt }: Props) {
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [shakingIds, setShakingIds] = useState<Set<string>>(new Set());

  const shuffledTargets = useMemo(
    () => shuffleArray(elements.map((el) => ({ id: el.id, target: el.target }))),
    [elements]
  );

  function handleSourceClick(id: string) {
    if (matchedIds.has(id)) return;
    setSelectedSource(id === selectedSource ? null : id);
  }

  function handleTargetClick(targetElementId: string) {
    if (!selectedSource || matchedIds.has(targetElementId)) return;

    if (selectedSource === targetElementId) {
      // Correct match
      const newMatched = new Set(matchedIds);
      newMatched.add(targetElementId);
      setMatchedIds(newMatched);
      setSelectedSource(null);

      if (newMatched.size === elements.length) {
        onSolved();
      }
    } else {
      // Wrong match
      const shaking = new Set([selectedSource, targetElementId]);
      setShakingIds(shaking);
      onWrongAttempt();
      setTimeout(() => {
        setShakingIds(new Set());
        setSelectedSource(null);
      }, 300);
    }
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Sources */}
      <div className="space-y-3" role="list" aria-label="Source items">
        {elements.map((el) => (
          <button
            key={el.id}
            role="listitem"
            aria-label={`Source: ${el.source}`}
            disabled={matchedIds.has(el.id)}
            onClick={() => handleSourceClick(el.id)}
            className={`w-full rounded-lg border p-3 text-left text-sm font-medium transition-all duration-200 ${
              matchedIds.has(el.id)
                ? "border-green-400/40 bg-green-900/30 text-green-300 cursor-default"
                : selectedSource === el.id
                ? "border-amber-400 bg-amber-400/10 text-amber-300"
                : "border-white/10 bg-white/5 text-white/80 hover:border-white/30"
            } ${shakingIds.has(el.id) ? "animate-shake" : ""}`}
          >
            {el.source}
          </button>
        ))}
      </div>

      {/* Targets (shuffled) */}
      <div className="space-y-3" role="list" aria-label="Target items">
        {shuffledTargets.map((t) => (
          <button
            key={t.id}
            role="listitem"
            aria-label={`Target: ${t.target}`}
            disabled={matchedIds.has(t.id)}
            onClick={() => handleTargetClick(t.id)}
            className={`w-full rounded-lg border p-3 text-left text-sm transition-all duration-200 ${
              matchedIds.has(t.id)
                ? "border-green-400/40 bg-green-900/30 text-green-300 cursor-default"
                : "border-white/10 bg-white/5 text-white/80 hover:border-white/30"
            } ${shakingIds.has(t.id) ? "animate-shake" : ""}`}
          >
            {t.target}
          </button>
        ))}
      </div>
    </div>
  );
}
