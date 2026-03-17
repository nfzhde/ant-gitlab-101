"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import ProgressDots from "./ProgressDots";
import { GameState } from "@/lib/types";
import { useGameState } from "@/components/GameStateProvider";

interface Props {
  gameState: GameState;
  currentChapterId?: string;
}

export default function TopBar({ gameState, currentChapterId }: Props) {
  const t = useTranslations("topBar");
  const { resetState } = useGameState();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [menuOpen]);

  function handleReset() {
    if (window.confirm(t("resetConfirm"))) {
      resetState();
      router.replace("/");
    }
    setMenuOpen(false);
  }

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-50 flex h-14 items-center justify-between bg-navy-900/95 px-4 backdrop-blur-sm">
      <Link href="/chapters" className="text-lg font-bold text-white">
        GitLab 101
      </Link>
      <ProgressDots gameState={gameState} currentChapterId={currentChapterId} />
      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Settings"
          >
            <span className="text-lg leading-none">{"\u22EF"}</span>
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 rounded-lg bg-navy-800 border border-white/10 shadow-lg py-1 z-50">
              <button
                onClick={handleReset}
                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5 transition-colors"
              >
                {t("resetProgress")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
