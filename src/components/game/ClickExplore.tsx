"use client";

import { useState } from "react";
import { ClickExploreElement } from "@/lib/types";

interface Props {
  elements: ClickExploreElement[];
  correctAnswer: string | string[];
  onSolved: () => void;
  onWrongAttempt: () => void;
}

export default function ClickExplore({ elements, correctAnswer, onSolved, onWrongAttempt }: Props) {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shakingId, setShakingId] = useState<string | null>(null);

  const isCorrect = (id: string) => {
    if (Array.isArray(correctAnswer)) return correctAnswer.includes(id);
    return id === correctAnswer;
  };

  function handleClick(element: ClickExploreElement) {
    if (isCorrect(element.id)) {
      setFeedback(element.feedback);
      onSolved();
    } else {
      setShakingId(element.id);
      setFeedback(element.feedback);
      onWrongAttempt();
      setTimeout(() => setShakingId(null), 300);
    }
  }

  return (
    <div className="space-y-4">
      <div
        className="relative w-full rounded-lg bg-navy-800 border border-white/10 overflow-hidden"
        style={{ aspectRatio: "16 / 10" }}
        role="region"
        aria-label="Interactive screen area"
      >
        {/* Simulated screen header */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-white/5 flex items-center gap-1.5 px-3">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
        </div>

        {elements.map((el) => (
          <button
            key={el.id}
            aria-label={el.label}
            onClick={() => handleClick(el)}
            className={`absolute rounded border border-transparent transition-all duration-200 hover:border-amber-400/60 hover:bg-amber-400/10 focus:outline-none focus:ring-2 focus:ring-amber-400/60 ${
              shakingId === el.id ? "animate-shake" : ""
            }`}
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: `${el.width}%`,
              height: `${el.height}%`,
            }}
          >
            <span className="block w-full h-full rounded bg-white/5 px-3 py-2 text-left text-sm text-white/80 truncate">
              {el.label}
            </span>
          </button>
        ))}
      </div>

      {feedback && (
        <div className="rounded-lg bg-white/5 border border-white/10 p-4 text-sm text-white/80">
          {feedback}
        </div>
      )}
    </div>
  );
}
