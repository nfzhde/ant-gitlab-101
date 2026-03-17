"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useGameState } from "@/components/GameStateProvider";
import { useLocale } from "next-intl";

export default function LandingPage() {
  const t = useTranslations("landing");
  const { state, setState, loaded } = useGameState();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const locale = useLocale();

  if (!loaded) return null;

  const hasExistingGame = state.playerName && state.completedChapters.length > 0;

  function handleStart() {
    const trimmed = name.trim();
    if (!trimmed) {
      setError(t("nameRequired"));
      return;
    }
    setState({ ...state, playerName: trimmed, locale });
    router.push("/chapters");
  }

  function handleContinue() {
    router.push("/chapters");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl mb-6">🔍</div>
      <h1 className="text-5xl font-bold text-white mb-2">
        {t("title")}
      </h1>
      <p className="text-xl text-amber-400 mb-12">{t("subtitle")}</p>

      {hasExistingGame ? (
        <div className="flex flex-col gap-4 items-center">
          <p className="text-white/70">
            {t("welcomeBack", { name: state.playerName })}
          </p>
          <button
            onClick={handleContinue}
            className="rounded-full bg-amber-400 px-8 py-3 text-lg font-bold text-navy-900 transition-transform hover:scale-105 active:scale-95"
          >
            {t("startButton")}
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4 items-center w-full max-w-sm">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleStart()}
            placeholder={t("namePlaceholder")}
            className="w-full rounded-xl bg-white/10 px-6 py-3 text-center text-lg text-white placeholder-white/40 outline-none ring-2 ring-transparent focus:ring-amber-400 transition-all"
            aria-label={t("namePlaceholder")}
          />
          {error && (
            <p className="text-red-400 text-sm" role="alert">{error}</p>
          )}
          <button
            onClick={handleStart}
            className="rounded-full bg-amber-400 px-8 py-3 text-lg font-bold text-navy-900 transition-transform hover:scale-105 active:scale-95"
          >
            {t("startButton")}
          </button>
        </div>
      )}
    </main>
  );
}
