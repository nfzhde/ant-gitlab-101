"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import ProgressDots from "./ProgressDots";
import { GameState } from "@/lib/types";

interface Props {
  gameState: GameState;
  currentChapterId?: string;
}

export default function TopBar({ gameState, currentChapterId }: Props) {
  const t = useTranslations("topBar");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center justify-between bg-navy-900/95 px-4 backdrop-blur-sm">
      <Link href="/chapters" className="text-lg font-bold text-white">
        GitLab 101
      </Link>
      <ProgressDots gameState={gameState} currentChapterId={currentChapterId} />
      <LanguageSwitcher />
    </header>
  );
}
