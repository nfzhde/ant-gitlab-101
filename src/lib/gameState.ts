import { GameState } from "./types";

const STORAGE_KEY = "gitlab-101-game-state";

const DEFAULT_STATE: GameState = {
  playerName: "",
  currentChapter: "prologue",
  completedChapters: [],
  collectedClues: [],
  locale: "en",
};

function isLocalStorageAvailable(): boolean {
  try {
    const test = "__storage_test__";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

let memoryFallback: GameState | null = null;
let storageAvailable: boolean | null = null;

export function isStorageAvailable(): boolean {
  if (storageAvailable === null) {
    storageAvailable = isLocalStorageAvailable();
  }
  return storageAvailable;
}

export function loadGameState(): GameState {
  if (isStorageAvailable()) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_STATE, ...JSON.parse(raw) };
      }
    } catch {
      // Fall through to default
    }
  } else if (memoryFallback) {
    return memoryFallback;
  }
  return { ...DEFAULT_STATE };
}

export function saveGameState(state: GameState): void {
  if (isStorageAvailable()) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      memoryFallback = state;
    }
  } else {
    memoryFallback = state;
  }
}

export function resetGameState(): void {
  if (isStorageAvailable()) {
    localStorage.removeItem(STORAGE_KEY);
  }
  memoryFallback = null;
}

export function completeChapter(
  state: GameState,
  chapterId: string
): GameState {
  const completedChapters = state.completedChapters.includes(chapterId)
    ? state.completedChapters
    : [...state.completedChapters, chapterId];
  const collectedClues = state.collectedClues.includes(chapterId)
    ? state.collectedClues
    : [...state.collectedClues, chapterId];
  return { ...state, completedChapters, collectedClues };
}

export const CHAPTER_ORDER = [
  "prologue",
  "ch1",
  "ch2",
  "ch3",
  "ch4",
  "ch5",
  "epilogue",
];

export function isChapterUnlocked(
  state: GameState,
  chapterId: string
): boolean {
  const idx = CHAPTER_ORDER.indexOf(chapterId);
  if (idx <= 0) return true;
  return state.completedChapters.includes(CHAPTER_ORDER[idx - 1]);
}

export function getNextChapter(chapterId: string): string | null {
  const idx = CHAPTER_ORDER.indexOf(chapterId);
  if (idx < 0 || idx >= CHAPTER_ORDER.length - 1) return null;
  return CHAPTER_ORDER[idx + 1];
}
