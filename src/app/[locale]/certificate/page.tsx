"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useGameState } from "@/components/GameStateProvider";
import { CHAPTER_ORDER } from "@/lib/gameState";
import { getChapters } from "@/lib/chapters";
import TopBar from "@/components/ui/TopBar";
import Certificate from "@/components/ui/Certificate";

export default function CertificatePage() {
  const locale = useLocale();
  const router = useRouter();
  const { state, loaded } = useGameState();
  const chapters = getChapters(locale);

  const allCompleted = loaded && CHAPTER_ORDER.every((id) =>
    state.completedChapters.includes(id)
  );

  useEffect(() => {
    if (loaded && !allCompleted) {
      router.replace("/chapters");
    }
  }, [loaded, allCompleted, router]);

  if (!loaded || !allCompleted) return null;

  return (
    <>
      <div className="no-print">
        <TopBar gameState={state} />
      </div>
      <main className="min-h-screen pt-20 px-4 pb-8 flex items-start justify-center">
        <Certificate
          playerName={state.playerName}
          chapters={chapters}
          collectedClues={state.collectedClues}
        />
      </main>
    </>
  );
}
