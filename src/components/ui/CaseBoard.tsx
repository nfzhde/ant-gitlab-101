"use client";

import { Chapter } from "@/lib/types";
import { GameState } from "@/lib/types";
import { isChapterUnlocked } from "@/lib/gameState";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

function parseBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

interface Props {
  chapters: Chapter[];
  gameState: GameState;
}

export default function CaseBoard({ chapters, gameState }: Props) {
  const router = useRouter();
  const t = useTranslations("caseBoard");

  return (
    <div className="mx-auto max-w-lg space-y-0">
      {chapters.map((chapter, index) => {
        const unlocked = isChapterUnlocked(gameState, chapter.id);
        const completed = gameState.completedChapters.includes(chapter.id);
        const isCurrent = unlocked && !completed;

        return (
          <div key={chapter.id} className="relative">
            {/* Connecting line */}
            {index < chapters.length - 1 && (
              <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-white/10" />
            )}

            <button
              onClick={() => unlocked && router.push(`/chapters/${chapter.id}`)}
              disabled={!unlocked}
              className={`relative z-10 flex w-full items-start gap-4 rounded-xl p-4 text-left transition-all ${
                completed
                  ? "bg-green-900/20 hover:bg-green-900/30"
                  : isCurrent
                    ? "bg-amber-400/10 ring-2 ring-amber-400/50 hover:bg-amber-400/20"
                    : "bg-white/5 opacity-50 cursor-not-allowed"
              }`}
              aria-label={`${chapter.title} - ${completed ? t("completed") : isCurrent ? t("current") : t("locked")}`}
            >
              {/* Status icon */}
              <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-lg ${
                completed
                  ? "bg-green-400/20"
                  : isCurrent
                    ? "bg-amber-400/20"
                    : "bg-white/10"
              }`}>
                {completed ? "✅" : isCurrent ? chapter.clue.icon : "🔒"}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white truncate">{chapter.title}</h3>
                  {completed && (
                    <span className="text-xs text-green-400 font-bold">{t("completed")}</span>
                  )}
                  {isCurrent && (
                    <span className="text-xs text-amber-400 font-bold">{t("current")}</span>
                  )}
                </div>
                <p className="text-sm text-white/60 truncate">{parseBold(chapter.subtitle)}</p>
                {completed && (
                  <p className="text-xs text-green-300/70 mt-1">
                    {chapter.clue.icon} {chapter.clue.title}
                  </p>
                )}
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}
