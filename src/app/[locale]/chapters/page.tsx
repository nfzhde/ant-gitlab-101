"use client";

import { useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useGameState } from "@/components/GameStateProvider";
import TopBar from "@/components/ui/TopBar";
import CaseBoard from "@/components/ui/CaseBoard";
import { getChapters } from "@/lib/chapters";

export default function ChaptersPage() {
  const t = useTranslations("caseBoard");
  const locale = useLocale();
  const { state, loaded } = useGameState();
  const chapters = getChapters(locale);
  const router = useRouter();

  useEffect(() => {
    if (loaded && !state.playerName) {
      router.replace("/");
    }
  }, [loaded, state.playerName, router]);

  if (!loaded || !state.playerName) return null;

  return (
    <>
      <TopBar gameState={state} />
      <main className="min-h-screen pt-14 px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-white">
          {t("title")}
        </h1>
        <CaseBoard chapters={chapters} gameState={state} />
      </main>
    </>
  );
}
