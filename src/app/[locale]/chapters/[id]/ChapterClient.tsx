"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useGameState } from "@/components/GameStateProvider";
import TopBar from "@/components/ui/TopBar";
import LearnPhase from "@/components/chapter/LearnPhase";
import PlayPhase from "@/components/chapter/PlayPhase";
import { getChapter } from "@/lib/chapters";
import { isChapterUnlocked, completeChapter, getNextChapter } from "@/lib/gameState";

export default function ChapterClient({ id }: { id: string }) {
  const locale = useLocale();
  const t = useTranslations("chapter");
  const { state, setState, loaded } = useGameState();
  const router = useRouter();
  const [phase, setPhase] = useState<"learn" | "play">("learn");
  const chapter = getChapter(locale, id);

  if (!loaded || !chapter) return null;

  if (!isChapterUnlocked(state, id)) {
    router.replace("/chapters");
    return null;
  }

  function handleGameComplete() {
    const newState = completeChapter(state, id);
    setState(newState);
  }

  function handleNextChapter() {
    const next = getNextChapter(id);
    if (next) {
      router.push(`/chapters/${next}`);
    } else {
      router.push("/certificate");
    }
  }

  return (
    <>
      <TopBar gameState={state} currentChapterId={id} />
      <main className="min-h-screen pt-14">
        {phase === "learn" ? (
          <LearnPhase
            chapter={chapter}
            onContinue={() => setPhase("play")}
          />
        ) : (
          <PlayPhase
            chapter={chapter}
            onComplete={handleGameComplete}
            onNext={handleNextChapter}
            isCompleted={state.completedChapters.includes(id)}
          />
        )}
      </main>
    </>
  );
}
