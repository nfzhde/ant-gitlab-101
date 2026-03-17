import { describe, it, expect, beforeEach } from "vitest";
import {
  loadGameState,
  saveGameState,
  resetGameState,
  completeChapter,
  isChapterUnlocked,
  getNextChapter,
  CHAPTER_ORDER,
} from "../gameState";
import { GameState } from "../types";

describe("gameState", () => {
  beforeEach(() => {
    localStorage.clear();
    // Also reset via the module's own function to clear memoryFallback
    resetGameState();
  });

  describe("loadGameState", () => {
    it("returns default state when nothing saved", () => {
      const state = loadGameState();
      expect(state.playerName).toBe("");
      expect(state.currentChapter).toBe("prologue");
      expect(state.completedChapters).toEqual([]);
      expect(state.collectedClues).toEqual([]);
    });

    it("loads saved state from localStorage", () => {
      const saved: GameState = {
        playerName: "Detective",
        currentChapter: "ch2",
        completedChapters: ["prologue", "ch1"],
        collectedClues: ["prologue", "ch1"],
        locale: "en",
      };
      localStorage.setItem("gitlab-101-game-state", JSON.stringify(saved));
      const state = loadGameState();
      expect(state.playerName).toBe("Detective");
      expect(state.completedChapters).toEqual(["prologue", "ch1"]);
    });
  });

  describe("saveGameState / resetGameState", () => {
    it("saves and resets state", () => {
      const state: GameState = {
        playerName: "Test",
        currentChapter: "ch1",
        completedChapters: ["prologue"],
        collectedClues: ["prologue"],
        locale: "en",
      };
      saveGameState(state);
      expect(loadGameState().playerName).toBe("Test");
      resetGameState();
      expect(loadGameState().playerName).toBe("");
    });
  });

  describe("completeChapter", () => {
    it("adds chapter to completed and clues", () => {
      const state: GameState = {
        playerName: "Test",
        currentChapter: "prologue",
        completedChapters: [],
        collectedClues: [],
        locale: "en",
      };
      const result = completeChapter(state, "prologue");
      expect(result.completedChapters).toEqual(["prologue"]);
      expect(result.collectedClues).toEqual(["prologue"]);
    });

    it("does not duplicate already-completed chapters", () => {
      const state: GameState = {
        playerName: "Test",
        currentChapter: "prologue",
        completedChapters: ["prologue"],
        collectedClues: ["prologue"],
        locale: "en",
      };
      const result = completeChapter(state, "prologue");
      expect(result.completedChapters).toEqual(["prologue"]);
    });
  });

  describe("isChapterUnlocked", () => {
    const state: GameState = {
      playerName: "Test",
      currentChapter: "ch1",
      completedChapters: ["prologue"],
      collectedClues: ["prologue"],
      locale: "en",
    };

    it("prologue is always unlocked", () => {
      expect(isChapterUnlocked(state, "prologue")).toBe(true);
    });

    it("ch1 is unlocked after prologue completed", () => {
      expect(isChapterUnlocked(state, "ch1")).toBe(true);
    });

    it("ch2 is locked when ch1 not completed", () => {
      expect(isChapterUnlocked(state, "ch2")).toBe(false);
    });
  });

  describe("getNextChapter", () => {
    it("returns next chapter in order", () => {
      expect(getNextChapter("prologue")).toBe("ch1");
      expect(getNextChapter("ch5")).toBe("epilogue");
    });

    it("returns null for last chapter", () => {
      expect(getNextChapter("epilogue")).toBeNull();
    });
  });

  describe("CHAPTER_ORDER", () => {
    it("has 7 chapters", () => {
      expect(CHAPTER_ORDER).toHaveLength(7);
    });

    it("starts with prologue and ends with epilogue", () => {
      expect(CHAPTER_ORDER[0]).toBe("prologue");
      expect(CHAPTER_ORDER[6]).toBe("epilogue");
    });
  });
});
