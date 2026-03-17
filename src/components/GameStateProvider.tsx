"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { GameState } from "@/lib/types";
import {
  loadGameState,
  saveGameState,
  resetGameState as resetStorage,
  isStorageAvailable,
} from "@/lib/gameState";
import { useTranslations } from "next-intl";

interface GameStateContextType {
  state: GameState;
  setState: (state: GameState) => void;
  resetState: () => void;
  loaded: boolean;
}

const GameStateContext = createContext<GameStateContextType | null>(null);

export function useGameState() {
  const ctx = useContext(GameStateContext);
  if (!ctx) throw new Error("useGameState must be used within GameStateProvider");
  return ctx;
}

export default function GameStateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setStateRaw] = useState<GameState>(loadGameState);
  const [loaded, setLoaded] = useState(false);
  const t = useTranslations("accessibility");

  useEffect(() => {
    setStateRaw(loadGameState());
    setLoaded(true);
  }, []);

  const setState = useCallback((newState: GameState) => {
    setStateRaw(newState);
    saveGameState(newState);
  }, []);

  const resetState = useCallback(() => {
    resetStorage();
    setStateRaw(loadGameState());
  }, []);

  return (
    <GameStateContext.Provider value={{ state, setState, resetState, loaded }}>
      {loaded && !isStorageAvailable() && (
        <div role="alert" className="bg-amber-500/20 text-amber-200 text-center text-sm py-2 px-4">
          {t("storageWarning")}
        </div>
      )}
      {children}
    </GameStateContext.Provider>
  );
}
