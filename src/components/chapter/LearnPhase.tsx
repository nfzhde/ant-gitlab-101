"use client";

import { Chapter } from "@/lib/types";
import { useTranslations } from "next-intl";

interface Props {
  chapter: Chapter;
  onContinue: () => void;
}

function parseBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function LearnPhase({ chapter, onContinue }: Props) {
  const t = useTranslations("chapter");

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      {/* Narrative intro */}
      <div className="mb-8 rounded-xl bg-amber-400/10 p-6 border border-amber-400/20">
        <p className="italic text-amber-200/90 leading-relaxed">
          {chapter.narrative.intro}
        </p>
      </div>

      {/* Lesson sections */}
      <div className="space-y-8">
        {chapter.lesson.sections.map((section, index) => (
          <section key={index}>
            <h2 className="text-2xl font-bold text-white mb-3">
              {section.heading}
            </h2>
            <div className="text-white/80 leading-relaxed whitespace-pre-line">
              {parseBold(section.body)}
            </div>
            {section.illustration && (
              <div className="mt-4 rounded-lg bg-white/5 p-8 text-center text-white/40">
                {section.illustration}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Continue button */}
      <div className="mt-12 text-center">
        <button
          onClick={onContinue}
          className="rounded-full bg-amber-400 px-8 py-3 text-lg font-bold text-navy-900 transition-transform hover:scale-105 active:scale-95"
        >
          {t("startInvestigation")}
        </button>
      </div>
    </div>
  );
}
