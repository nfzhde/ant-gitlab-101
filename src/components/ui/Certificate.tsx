"use client";

import { useTranslations, useLocale } from "next-intl";
import { Chapter } from "@/lib/types";

interface Props {
  playerName: string;
  chapters: Chapter[];
  collectedClues: string[];
}

export default function Certificate({ playerName, chapters, collectedClues }: Props) {
  const t = useTranslations("certificate");
  const locale = useLocale();

  const dateStr = new Date().toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const clueChapters = chapters.filter((ch) => collectedClues.includes(ch.id));

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="certificate-card relative w-full max-w-2xl rounded-2xl border-4 border-double border-amber-400 bg-white p-10 text-navy-900 shadow-2xl print:shadow-none print:border-amber-500 print:bg-white">
        {/* Decorative corners */}
        <div className="absolute top-3 left-3 h-6 w-6 border-t-2 border-l-2 border-amber-400" />
        <div className="absolute top-3 right-3 h-6 w-6 border-t-2 border-r-2 border-amber-400" />
        <div className="absolute bottom-3 left-3 h-6 w-6 border-b-2 border-l-2 border-amber-400" />
        <div className="absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-amber-400" />

        <div className="text-center">
          <div className="text-5xl mb-4">🏆</div>
          <h1 className="text-3xl font-bold mb-6 text-navy-900">
            {t("title")}
          </h1>
          <p className="text-lg leading-relaxed mb-8 text-navy-700">
            {t("body", { name: playerName })}
          </p>
          <p className="text-sm text-navy-700/70 mb-8">
            {t("date", { date: dateStr })}
          </p>

          {clueChapters.length > 0 && (
            <div className="mt-6 border-t border-amber-400/30 pt-6">
              <h2 className="text-lg font-semibold mb-4 text-navy-900">
                Collected Clues
              </h2>
              <ul className="grid grid-cols-2 gap-3 text-left">
                {clueChapters.map((ch) => (
                  <li
                    key={ch.id}
                    className="flex items-center gap-2 text-sm text-navy-700"
                  >
                    <span className="text-lg">{ch.clue.icon}</span>
                    <span>{ch.clue.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => window.print()}
        className="no-print rounded-full bg-amber-400 px-8 py-3 text-lg font-bold text-navy-900 transition-transform hover:scale-105 active:scale-95"
      >
        {t("print")}
      </button>
    </div>
  );
}
