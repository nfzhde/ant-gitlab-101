"use client";

import { useState } from "react";
import { ReadAnswerElement } from "@/lib/types";

interface Props {
  elements: ReadAnswerElement[];
  correctAnswer: string | string[];
  onSolved: () => void;
  onWrongAttempt: () => void;
}

export default function ReadAnswer({ elements, correctAnswer, onSolved, onWrongAttempt }: Props) {
  const [disabledOptions, setDisabledOptions] = useState<Set<string>>(new Set());
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [correctId, setCorrectId] = useState<string | null>(null);

  const isCorrect = (id: string) => {
    if (Array.isArray(correctAnswer)) return correctAnswer.includes(id);
    return id === correctAnswer;
  };

  function handleOptionClick(optionId: string) {
    if (disabledOptions.has(optionId) || correctId) return;

    if (isCorrect(optionId)) {
      setCorrectId(optionId);
      onSolved();
    } else {
      setShakingId(optionId);
      setDisabledOptions((prev) => new Set(prev).add(optionId));
      onWrongAttempt();
      setTimeout(() => setShakingId(null), 300);
    }
  }

  return (
    <div className="space-y-6">
      {elements.map((el) => (
        <div key={el.id} className="space-y-4">
          {/* Content card */}
          <div className="rounded-lg bg-navy-800 border border-white/10 p-5 max-h-72 overflow-y-auto">
            <div className="whitespace-pre-wrap text-sm text-white/80 leading-relaxed">
              {el.content}
            </div>
          </div>

          {/* Question */}
          <p className="text-base font-semibold text-white">{el.question}</p>

          {/* Options */}
          <div className="space-y-3" role="list" aria-label="Answer options">
            {el.options.map((opt) => (
              <button
                key={opt.id}
                role="listitem"
                aria-label={opt.text}
                disabled={disabledOptions.has(opt.id) || correctId !== null}
                onClick={() => handleOptionClick(opt.id)}
                className={`w-full rounded-lg border p-3 text-left text-sm transition-all duration-200 ${
                  correctId === opt.id
                    ? "border-green-400/40 bg-green-900/30 text-green-300"
                    : disabledOptions.has(opt.id)
                    ? "border-white/5 bg-white/2 text-white/30 cursor-not-allowed"
                    : "border-white/10 bg-white/5 text-white/80 hover:border-white/30"
                } ${shakingId === opt.id ? "animate-shake" : ""}`}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
