export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  lesson: {
    sections: LessonSection[];
  };
  game: GameConfig;
  clue: Clue;
  narrative: {
    intro: string;
    outro: string;
  };
}

export interface LessonSection {
  heading: string;
  body: string;
  illustration?: string;
}

export type GameType =
  | "click-explore"
  | "drag-match"
  | "search-find"
  | "read-answer"
  | "puzzle-solve";

export interface GameConfig {
  type: GameType;
  instruction: string;
  hints: string[];
  elements: GameElement[];
  correctAnswer: string | string[];
}

export type GameElement =
  | ClickExploreElement
  | DragMatchElement
  | SearchFindElement
  | ReadAnswerElement
  | PuzzleSolveElement;

export interface ClickExploreElement {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  feedback: string;
}

export interface DragMatchElement {
  id: string;
  source: string;
  target: string;
}

export interface SearchFindElement {
  id: string;
  name: string;
  type: "file" | "folder";
  children?: SearchFindElement[];
  content?: string;
}

export interface ReadAnswerElement {
  id: string;
  content: string;
  question: string;
  options: { id: string; text: string }[];
}

export interface PuzzleSolveElement {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Clue {
  title: string;
  description: string;
  icon: string;
}

export interface GameState {
  playerName: string;
  currentChapter: string;
  completedChapters: string[];
  collectedClues: string[];
  locale: string;
}
