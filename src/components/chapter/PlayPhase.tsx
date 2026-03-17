"use client";

import { Chapter } from "@/lib/types";
import { useTranslations } from "next-intl";

interface Props {
  chapter: Chapter;
  onComplete: () => void;
  onNext: () => void;
  isCompleted: boolean;
}

export default function PlayPhase({ chapter, onComplete, onNext, isCompleted }: Props) {
  const t = useTranslations("chapter");

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="rounded-xl bg-white/5 p-6">
        <h2 className="text-xl font-bold text-white mb-4">
          {t("playPhase")}
        </h2>
        <p className="text-white/70 mb-6">{chapter.game.instruction}</p>

        {!isCompleted ? (
          <button
            onClick={onComplete}
            className="rounded-full bg-amber-400 px-8 py-3 text-lg font-bold text-navy-900 transition-transform hover:scale-105 active:scale-95"
          >
            Complete Chapter (dev)
          </button>
        ) : (
          <div className="space-y-4">
            <div className="rounded-lg bg-green-900/30 border border-green-400/30 p-4 text-center">
              <p className="text-green-400 font-bold">{t("chapterComplete")}</p>
              <p className="text-sm text-green-300/70 mt-1">
                {t("clueFound")}: {chapter.clue.icon} {chapter.clue.title}
              </p>
            </div>
            <div className="text-center">
              <button
                onClick={onNext}
                className="rounded-full bg-amber-400 px-8 py-3 text-lg font-bold text-navy-900 transition-transform hover:scale-105 active:scale-95"
              >
                {t("nextChapter")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
