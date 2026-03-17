"use client";

import { CHAPTER_ORDER } from "@/lib/gameState";
import { GameState } from "@/lib/types";

interface Props {
  gameState: GameState;
  currentChapterId?: string;
}

export default function ProgressDots({ gameState, currentChapterId }: Props) {
  return (
    <div className="flex items-center gap-1.5" role="progressbar" aria-label="Chapter progress">
      {CHAPTER_ORDER.map((id) => {
        const isCompleted = gameState.completedChapters.includes(id);
        const isCurrent = id === currentChapterId;
        return (
          <div
            key={id}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              isCompleted
                ? "bg-green-400"
                : isCurrent
                  ? "bg-amber-400"
                  : "bg-white/20"
            }`}
            aria-current={isCurrent ? "step" : undefined}
          />
        );
      })}
    </div>
  );
}
