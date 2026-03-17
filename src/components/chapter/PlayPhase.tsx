"use client";

import { useState, useRef, useEffect } from "react";
import { Chapter, ClickExploreElement, DragMatchElement, SearchFindElement, ReadAnswerElement, PuzzleSolveElement, Clue } from "@/lib/types";
import { useTranslations } from "next-intl";
import ClickExplore from "@/components/game/ClickExplore";
import DragMatch from "@/components/game/DragMatch";
import SearchFind from "@/components/game/SearchFind";
import ReadAnswer from "@/components/game/ReadAnswer";
import PuzzleSolve from "@/components/game/PuzzleSolve";
import MascotHint from "@/components/ui/MascotHint";
import ClueReveal from "@/components/ui/ClueReveal";

interface Props {
  chapter: Chapter;
  onComplete: () => void;
  onNext: () => void;
  isCompleted: boolean;
  collectedClues?: Clue[];
}

export default function PlayPhase({ chapter, onComplete, onNext, isCompleted, collectedClues = [] }: Props) {
  const t = useTranslations("chapter");
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [solved, setSolved] = useState(false);
  const [showClueReveal, setShowClueReveal] = useState(false);
  const [clueDismissed, setClueDismissed] = useState(false);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  function handleWrongAttempt() {
    setWrongAttempts((prev) => prev + 1);
  }

  function handleSolved() {
    setSolved(true);
    setShowClueReveal(true);
  }

  function handleClueDismiss() {
    setShowClueReveal(false);
    setClueDismissed(true);
    onComplete();
  }

  useEffect(() => {
    if (clueDismissed && nextButtonRef.current) {
      nextButtonRef.current.focus();
    }
  }, [clueDismissed]);

  function renderGame() {
    const { game } = chapter;

    switch (game.type) {
      case "click-explore":
        return (
          <ClickExplore
            elements={game.elements as ClickExploreElement[]}
            correctAnswer={game.correctAnswer}
            onSolved={handleSolved}
            onWrongAttempt={handleWrongAttempt}
          />
        );
      case "drag-match":
        return (
          <DragMatch
            elements={game.elements as DragMatchElement[]}
            onSolved={handleSolved}
            onWrongAttempt={handleWrongAttempt}
          />
        );
      case "search-find":
        return (
          <SearchFind
            elements={game.elements as SearchFindElement[]}
            correctAnswer={game.correctAnswer}
            onSolved={handleSolved}
            onWrongAttempt={handleWrongAttempt}
          />
        );
      case "read-answer":
        return (
          <ReadAnswer
            elements={game.elements as ReadAnswerElement[]}
            correctAnswer={game.correctAnswer}
            onSolved={handleSolved}
            onWrongAttempt={handleWrongAttempt}
          />
        );
      case "puzzle-solve":
        return (
          <PuzzleSolve
            elements={game.elements as PuzzleSolveElement[]}
            clues={collectedClues}
            onSolved={handleSolved}
            onWrongAttempt={handleWrongAttempt}
          />
        );
      default:
        return null;
    }
  }

  // If already completed from a previous session, show completed state
  if (isCompleted && !solved) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-xl bg-white/5 p-6 space-y-4">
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
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="rounded-xl bg-white/5 p-6">
        <h2 className="text-xl font-bold text-white mb-2">
          {t("playPhase")}
        </h2>
        <p className="text-white/70 mb-6">{chapter.game.instruction}</p>

        {!solved && !clueDismissed && renderGame()}

        {clueDismissed && (
          <div className="space-y-4">
            <div className="rounded-lg bg-green-900/30 border border-green-400/30 p-4 text-center">
              <p className="text-green-400 font-bold">{t("chapterComplete")}</p>
              <p className="text-sm text-green-300/70 mt-1">
                {t("clueFound")}: {chapter.clue.icon} {chapter.clue.title}
              </p>
            </div>
            <div className="text-center">
              <button
                ref={nextButtonRef}
                onClick={onNext}
                aria-label="Next chapter"
                className="rounded-full bg-amber-400 px-8 py-3 text-lg font-bold text-navy-900 transition-transform hover:scale-105 active:scale-95"
              >
                {t("nextChapter")}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mascot hint during gameplay */}
      {!solved && !clueDismissed && (
        <MascotHint hints={chapter.game.hints} wrongAttempts={wrongAttempts} />
      )}

      {/* Clue reveal overlay */}
      {showClueReveal && (
        <ClueReveal
          clue={chapter.clue}
          narrative={chapter.narrative.outro}
          onDismiss={handleClueDismiss}
        />
      )}
    </div>
  );
}
