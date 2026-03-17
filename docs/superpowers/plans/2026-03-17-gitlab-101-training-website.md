# GitLab 101 Training Website Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive, gamified detective mystery website that teaches non-technical employees to navigate GitLab in read-only mode.

**Architecture:** Next.js 15 App Router with static export. Trilingual (EN/ZH/DE) via next-intl with pathname-based routing. Game state in localStorage. Content driven by JSON files per locale, separated from presentation components.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS, next-intl, Framer Motion (motion/mini), @dnd-kit/core

**Spec:** `docs/superpowers/specs/2026-03-17-gitlab-101-training-website-design.md`

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `src/app/layout.tsx`, `.gitignore`

- [ ] **Step 1: Initialize Next.js 15 project**

Run:
```bash
cd /Users/martin/Develop/ant-gitlab-101
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias --turbopack
```
Select defaults when prompted. This scaffolds the project with App Router, TypeScript, Tailwind, and src/ directory.

- [ ] **Step 2: Install additional dependencies**

Run:
```bash
npm install next-intl framer-motion @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
```

- [ ] **Step 3: Install Google Font (Nunito)**

Run:
```bash
npm install @fontsource/nunito
```

- [ ] **Step 4: Configure static export in next.config.ts**

Edit `next.config.ts`:
```typescript
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);
```

- [ ] **Step 5: Install next-intl plugin dependency**

Run:
```bash
npm install next-intl
```
(Already installed above, but verify no peer dep issues.)

- [ ] **Step 6: Update .gitignore**

Add `.superpowers/` to `.gitignore`.

- [ ] **Step 7: Verify project builds**

Run:
```bash
npm run build
```
Expected: Build succeeds (may warn about missing i18n config — that's fine, we set it up next).

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js 15 project with dependencies"
```

---

## Task 2: i18n Setup & Routing

**Files:**
- Create: `src/i18n/request.ts`, `src/i18n/routing.ts`, `src/i18n/navigation.ts`
- Create: `src/content/en/ui.json`, `src/content/zh/ui.json`, `src/content/de/ui.json`
- Modify: `src/app/layout.tsx`
- Create: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Create i18n routing config**

Create `src/i18n/routing.ts`:
```typescript
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "zh", "de"],
  defaultLocale: "en",
});
```

- [ ] **Step 2: Create i18n request config**

Create `src/i18n/request.ts`:
```typescript
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../content/${locale}/ui.json`)).default,
  };
});
```

- [ ] **Step 3: Create navigation helpers**

Create `src/i18n/navigation.ts`:
```typescript
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
```

- [ ] **Step 4: Create UI translation files**

Create `src/content/en/ui.json`:
```json
{
  "landing": {
    "title": "The Vanishing Release",
    "subtitle": "A GitLab Detective Mystery",
    "namePlaceholder": "Enter your name, detective...",
    "startButton": "Start Investigation",
    "nameRequired": "Every detective needs a name!",
    "welcomeBack": "Welcome back, {name}!"
  },
  "topBar": {
    "home": "Home",
    "chapters": "Case Board",
    "resetProgress": "Reset Progress",
    "resetConfirm": "This will erase all progress. Are you sure?"
  },
  "chapter": {
    "learnPhase": "Briefing",
    "playPhase": "Investigation",
    "continue": "Continue",
    "startInvestigation": "Begin Investigation",
    "nextChapter": "Next Chapter",
    "hintButton": "Ask for a hint",
    "clueFound": "CLUE FOUND",
    "chapterComplete": "Chapter Complete"
  },
  "certificate": {
    "title": "Certificate of Completion",
    "body": "This certifies that {name} has successfully solved The Vanishing Release and mastered the basics of GitLab navigation.",
    "date": "Date: {date}",
    "print": "Print Certificate"
  },
  "caseBoard": {
    "title": "Case Board",
    "locked": "Locked",
    "completed": "Completed",
    "current": "Current"
  },
  "accessibility": {
    "storageWarning": "Your browser does not support local storage. Progress will not be saved between visits."
  }
}
```

Create `src/content/zh/ui.json`:
```json
{
  "landing": {
    "title": "消失的版本",
    "subtitle": "一个 GitLab 侦探之谜",
    "namePlaceholder": "输入你的名字，侦探……",
    "startButton": "开始调查",
    "nameRequired": "每个侦探都需要一个名字！",
    "welcomeBack": "欢迎回来，{name}！"
  },
  "topBar": {
    "home": "首页",
    "chapters": "案件面板",
    "resetProgress": "重置进度",
    "resetConfirm": "这将清除所有进度。确定吗？"
  },
  "chapter": {
    "learnPhase": "简报",
    "playPhase": "调查",
    "continue": "继续",
    "startInvestigation": "开始调查",
    "nextChapter": "下一章",
    "hintButton": "请求提示",
    "clueFound": "发现线索",
    "chapterComplete": "章节完成"
  },
  "certificate": {
    "title": "结业证书",
    "body": "兹证明 {name} 已成功破解"消失的版本"案件，掌握了 GitLab 基本导航技能。",
    "date": "日期：{date}",
    "print": "打印证书"
  },
  "caseBoard": {
    "title": "案件面板",
    "locked": "未解锁",
    "completed": "已完成",
    "current": "当前"
  },
  "accessibility": {
    "storageWarning": "您的浏览器不支持本地存储。进度不会在访问之间保存。"
  }
}
```

Create `src/content/de/ui.json`:
```json
{
  "landing": {
    "title": "Das verschwundene Release",
    "subtitle": "Ein GitLab-Detektivrätsel",
    "namePlaceholder": "Gib deinen Namen ein, Detektiv...",
    "startButton": "Ermittlung starten",
    "nameRequired": "Jeder Detektiv braucht einen Namen!",
    "welcomeBack": "Willkommen zurück, {name}!"
  },
  "topBar": {
    "home": "Startseite",
    "chapters": "Fallübersicht",
    "resetProgress": "Fortschritt zurücksetzen",
    "resetConfirm": "Dies löscht den gesamten Fortschritt. Bist du sicher?"
  },
  "chapter": {
    "learnPhase": "Einweisung",
    "playPhase": "Ermittlung",
    "continue": "Weiter",
    "startInvestigation": "Ermittlung beginnen",
    "nextChapter": "Nächstes Kapitel",
    "hintButton": "Hinweis anfordern",
    "clueFound": "HINWEIS GEFUNDEN",
    "chapterComplete": "Kapitel abgeschlossen"
  },
  "certificate": {
    "title": "Abschlusszertifikat",
    "body": "Hiermit wird bescheinigt, dass {name} den Fall „Das verschwundene Release" erfolgreich gelöst und die Grundlagen der GitLab-Navigation erlernt hat.",
    "date": "Datum: {date}",
    "print": "Zertifikat drucken"
  },
  "caseBoard": {
    "title": "Fallübersicht",
    "locked": "Gesperrt",
    "completed": "Abgeschlossen",
    "current": "Aktuell"
  },
  "accessibility": {
    "storageWarning": "Dein Browser unterstützt keinen lokalen Speicher. Der Fortschritt wird zwischen Besuchen nicht gespeichert."
  }
}
```

- [ ] **Step 5: Create root layout**

**Note:** No `middleware.ts` is needed — static export does not support runtime middleware. Locale detection is handled by client-side redirect in the root `page.tsx`.

Replace `src/app/layout.tsx`:
```typescript
import type { Metadata } from "next";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitLab 101 — The Vanishing Release",
  description:
    "An interactive detective mystery to learn GitLab basics",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
```

- [ ] **Step 7: Create locale layout**

Create `src/app/[locale]/layout.tsx`:
```typescript
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="font-nunito antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 8: Create root redirect page**

Create `src/app/page.tsx`:
```typescript
import { redirect } from "next/navigation";

export default function RootPage() {
  redirect("/en");
}
```

**Note:** For static export, this generates an `index.html` that redirects to `/en`. Client-side locale detection will be added later as an enhancement in the landing page itself.

- [ ] **Step 9: Create placeholder locale landing page**

Create `src/app/[locale]/page.tsx`:
```typescript
import { useTranslations } from "next-intl";

export default function LandingPage() {
  const t = useTranslations("landing");
  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-4xl font-bold">{t("title")}</h1>
    </main>
  );
}
```

- [ ] **Step 10: Configure Tailwind v4 theme in globals.css**

Tailwind v4 uses CSS-based configuration (no `tailwind.config.ts`). Delete `tailwind.config.ts` if it was generated by `create-next-app`, then add theme tokens to `src/app/globals.css` (see Task 6, Step 4 for the full CSS file with `@theme` block).

- [ ] **Step 11: Verify build**

Run:
```bash
npm run build
```
Expected: Build succeeds, generates static pages for `/en`, `/zh`, `/de`.

- [ ] **Step 12: Commit**

```bash
git add -A
git commit -m "feat: set up i18n routing with next-intl for EN/ZH/DE"
```

---

## Task 3: TypeScript Types & Game State

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/gameState.ts`
- Create: `src/lib/chapters.ts`

- [ ] **Step 1: Create type definitions**

Create `src/lib/types.ts`:
```typescript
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
```

- [ ] **Step 2: Create game state manager**

Create `src/lib/gameState.ts`:
```typescript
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
```

- [ ] **Step 3: Create chapter data loader**

Create `src/lib/chapters.ts`:
```typescript
import { Chapter } from "./types";

import enChapters from "@/content/en/chapters.json";
import zhChapters from "@/content/zh/chapters.json";
import deChapters from "@/content/de/chapters.json";

const chaptersByLocale: Record<string, Chapter[]> = {
  en: enChapters as Chapter[],
  zh: zhChapters as Chapter[],
  de: deChapters as Chapter[],
};

export function getChapters(locale: string): Chapter[] {
  return chaptersByLocale[locale] ?? chaptersByLocale.en;
}

export function getChapter(
  locale: string,
  id: string
): Chapter | undefined {
  return getChapters(locale).find((ch) => ch.id === id);
}
```

- [ ] **Step 4: Verify TypeScript compiles**

Run:
```bash
npx tsc --noEmit
```
Expected: May fail due to missing chapter JSON files — that's expected at this stage.

- [ ] **Step 5: Commit**

```bash
git add src/lib/
git commit -m "feat: add TypeScript types, game state manager, and chapter loader"
```

---

## Task 4: English Chapter Content

**Files:**
- Create: `src/content/en/chapters.json`

This is the core content for the detective mystery. Each chapter includes lesson text, game configuration, clues, and narrative. ZH and DE will be created as translations of this file.

- [ ] **Step 1: Create English chapters.json**

Create `src/content/en/chapters.json` with all 7 chapters (prologue through epilogue). Each chapter follows the `Chapter` type schema.

The content should include:
- **Prologue**: Lesson about what GitLab is (version control, collaboration platform). Game: click-explore on a simulated email/dashboard to find the project link.
- **Ch 1 (The Scene)**: Lesson about projects, groups, sidebar navigation. Game: drag-match — match GitLab navigation items (Projects, Groups, Sidebar sections) to their descriptions. Per spec, Ch 1 uses both click-explore and drag-match; implement as drag-match here since Prologue already covers click-explore.
- **Ch 2 (The Evidence)**: Lesson about files, repositories, READMEs. Game: search-find through a file tree to locate the hidden note.
- **Ch 3 (The Witnesses)**: Lesson about issues and comments. Game: drag-match — match issue attributes (labels, assignees, milestones) to their purposes, then read-answer to identify the witness. Per spec, Ch 3 uses both drag-match and read-answer; implement the primary interaction as read-answer with a drag-match warm-up.
- **Ch 4 (The Trail)**: Lesson about merge requests. Game: read-answer — review MRs to find the problematic one.
- **Ch 5 (The Solution)**: Lesson about wikis and documentation. Game: search-find in a wiki structure to locate recovery instructions.
- **Epilogue**: Brief recap. Game: puzzle-solve — select the correct conclusion from the clues.

**Note on multi-interaction chapters:** The spec assigns some chapters multiple interaction types. For Ch 1 and Ch 3, implement them as a two-part game scene: a warm-up interaction (drag-match) followed by the main investigation. The `game` field in chapters.json for these should use the primary type, and add an optional `warmup` field with the secondary game config.

Each lesson section should use real-world analogies (e.g., "A repository is like a shared folder on your company drive, but with a time machine — you can see every change ever made").

GitLab terms should appear in **bold** with brief explanations.

**Important:** This is a substantial content file (~300-400 lines of JSON). Write all 7 chapters with complete lesson text, game elements, hints, clues, and narrative text. Every game must have at least 3 hints and 4+ interactive elements.

- [ ] **Step 2: Verify JSON is valid**

Run:
```bash
node -e "JSON.parse(require('fs').readFileSync('src/content/en/chapters.json', 'utf8')); console.log('Valid JSON')"
```
Expected: "Valid JSON"

- [ ] **Step 3: Commit**

```bash
git add src/content/en/chapters.json
git commit -m "feat: add English chapter content for all 7 chapters"
```

---

## Task 5: Chinese & German Chapter Content

**Files:**
- Create: `src/content/zh/chapters.json`
- Create: `src/content/de/chapters.json`

- [ ] **Step 1: Create Chinese chapters.json**

Translate `src/content/en/chapters.json` to Simplified Chinese. Keep all `id` fields, illustration references, and element IDs identical. Only translate user-facing strings: titles, subtitles, lesson text, game instructions, hints, clue titles/descriptions, narrative text, and option labels.

GitLab terms (Repository, Merge Request, Issue, Wiki, etc.) stay in English with Chinese explanation in parentheses, e.g., "**Repository**（代码仓库）".

- [ ] **Step 2: Create German chapters.json**

Same approach as Chinese. GitLab terms stay in English with German explanation, e.g., "**Repository** (Code-Speicher)".

- [ ] **Step 3: Verify both JSON files**

Run:
```bash
node -e "JSON.parse(require('fs').readFileSync('src/content/zh/chapters.json', 'utf8')); console.log('ZH: Valid')"
node -e "JSON.parse(require('fs').readFileSync('src/content/de/chapters.json', 'utf8')); console.log('DE: Valid')"
```

- [ ] **Step 4: Verify build with all content**

Run:
```bash
npx tsc --noEmit
```
Expected: No type errors.

- [ ] **Step 5: Commit**

```bash
git add src/content/zh/ src/content/de/
git commit -m "feat: add Chinese and German chapter translations"
```

---

## Task 6: UI Shell — TopBar, ProgressDots, Layout

**Files:**
- Create: `src/components/ui/TopBar.tsx`
- Create: `src/components/ui/ProgressDots.tsx`
- Create: `src/components/ui/LanguageSwitcher.tsx`
- Modify: `src/app/[locale]/layout.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Create LanguageSwitcher component**

Create `src/components/ui/LanguageSwitcher.tsx`:
```typescript
"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useLocale } from "next-intl";

const LOCALE_LABELS: Record<string, string> = {
  en: "EN",
  zh: "中文",
  de: "DE",
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function onChange(newLocale: string) {
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Language">
      {routing.locales.map((loc) => (
        <button
          key={loc}
          onClick={() => onChange(loc)}
          role="radio"
          aria-checked={locale === loc}
          className={`rounded-full px-3 py-1 text-sm font-bold transition-colors ${
            locale === loc
              ? "bg-amber-400 text-navy-900"
              : "text-white/70 hover:text-white hover:bg-white/10"
          }`}
        >
          {LOCALE_LABELS[loc]}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create ProgressDots component**

Create `src/components/ui/ProgressDots.tsx`:
```typescript
"use client";

import { CHAPTER_ORDER } from "@/lib/gameState";
import { GameState } from "@/lib/types";

interface Props {
  gameState: GameState;
  currentChapterId?: string;
}

export default function ProgressDots({ gameState, currentChapterId }: Props) {
  return (
    <div className="flex items-center gap-1.5" role="progressbar" aria-label="Chapter progress">
      {CHAPTER_ORDER.map((id) => {
        const isCompleted = gameState.completedChapters.includes(id);
        const isCurrent = id === currentChapterId;
        return (
          <div
            key={id}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              isCompleted
                ? "bg-green-400"
                : isCurrent
                  ? "bg-amber-400"
                  : "bg-white/20"
            }`}
            aria-current={isCurrent ? "step" : undefined}
          />
        );
      })}
    </div>
  );
}
```

- [ ] **Step 3: Create TopBar component**

Create `src/components/ui/TopBar.tsx`:
```typescript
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
        🔍 GitLab 101
      </Link>
      <ProgressDots gameState={gameState} currentChapterId={currentChapterId} />
      <LanguageSwitcher />
    </header>
  );
}
```

- [ ] **Step 4: Update globals.css with theme colors and base styles**

Replace `src/app/globals.css` with Tailwind v4 CSS-first configuration:
```css
@import "tailwindcss";

@theme {
  --font-nunito: "Nunito", sans-serif;

  --color-navy-700: #1a2d52;
  --color-navy-800: #121f3d;
  --color-navy-900: #0a1628;

  --color-amber-400: #fbbf24;
  --color-amber-500: #f59e0b;
}

@layer base {
  body {
    @apply bg-navy-900 text-white font-nunito;
  }
}

@media print {
  .no-print {
    display: none !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Note:** Tailwind v4 uses `@theme` blocks instead of `tailwind.config.ts`. Delete `tailwind.config.ts` if it exists after scaffolding.

- [ ] **Step 5: Update locale layout to include TopBar**

Modify `src/app/[locale]/layout.tsx` to wrap children with a game state provider pattern. For now, use a simple client wrapper:

Create `src/components/GameStateProvider.tsx`:
```typescript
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
```

Update `src/app/[locale]/layout.tsx` to use it:
```typescript
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import GameStateProvider from "@/components/GameStateProvider";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="font-nunito antialiased">
        <NextIntlClientProvider messages={messages}>
          <GameStateProvider>
            {children}
          </GameStateProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Verify build**

Run:
```bash
npm run build
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add TopBar, ProgressDots, LanguageSwitcher, and GameStateProvider"
```

---

## Task 7: Landing Page

**Files:**
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Build the full landing page**

Replace `src/app/[locale]/page.tsx` with:
- Detective-themed hero section with title and subtitle
- Name input field with validation
- "Start Investigation" button that saves name to game state and navigates to `/chapters`
- Playful styling: dark navy background, large title with amber accent, magnifying glass emoji or SVG illustration
- The page should check if a game is already in progress and offer to continue

```typescript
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
```

- [ ] **Step 2: Verify in dev mode**

Run:
```bash
npm run dev
```
Open `http://localhost:3000/en`. Verify:
- Title and subtitle render
- Name input works
- Button navigates to `/en/chapters` (will 404, expected)

- [ ] **Step 3: Commit**

```bash
git add src/app/\\[locale\\]/page.tsx
git commit -m "feat: build landing page with name entry and continue flow"
```

---

## Task 8: Case Board (Chapter Map)

**Files:**
- Create: `src/app/[locale]/chapters/page.tsx`
- Create: `src/components/ui/CaseBoard.tsx`

- [ ] **Step 1: Create CaseBoard component**

Create `src/components/ui/CaseBoard.tsx`:
A visual "detective string-and-pins board" showing all chapters as connected nodes.
- Each chapter shows: title, status (locked/current/completed), clue icon if collected
- Locked chapters are dimmed with a lock icon
- Current chapter pulses with amber glow
- Completed chapters show a green check and the clue icon
- Chapters are connected by lines (string on corkboard aesthetic)
- Clicking an unlocked chapter navigates to it

Use Tailwind for styling. The board should be a vertical list on mobile and a more spread-out arrangement on desktop.

- [ ] **Step 2: Create chapters page**

Create `src/app/[locale]/chapters/page.tsx`:
```typescript
"use client";

import { useTranslations, useLocale } from "next-intl";
import { useGameState } from "@/components/GameStateProvider";
import TopBar from "@/components/ui/TopBar";
import CaseBoard from "@/components/ui/CaseBoard";
import { getChapters } from "@/lib/chapters";

export default function ChaptersPage() {
  const t = useTranslations("caseBoard");
  const locale = useLocale();
  const { state, loaded } = useGameState();
  const chapters = getChapters(locale);

  if (!loaded) return null;

  return (
    <>
      <TopBar gameState={state} />
      <main className="min-h-screen pt-14 px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-white">
          {t("title")}
        </h1>
        <CaseBoard chapters={chapters} gameState={state} />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Verify in dev mode**

Run `npm run dev`, navigate to `http://localhost:3000/en/chapters`.
Verify: Case board renders with all 7 chapters, only Prologue is unlocked.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add case board chapter map page"
```

---

## Task 9: Chapter Page Shell — Learn & Play Phases

**Files:**
- Create: `src/app/[locale]/chapters/[id]/page.tsx` (server component)
- Create: `src/app/[locale]/chapters/[id]/ChapterClient.tsx` (client component)
- Create: `src/components/chapter/LearnPhase.tsx`
- Create: `src/components/chapter/PlayPhase.tsx`

- [ ] **Step 1: Create LearnPhase component**

Create `src/components/chapter/LearnPhase.tsx`:
- Renders the lesson sections from chapter data
- Each section: heading, body text (with simple markdown bold rendering), optional illustration
- Warm off-white background for lesson sections
- "Continue" button at the bottom to advance to Play phase
- Narrative intro text displayed before the lesson in a story-card style

- [ ] **Step 2: Create PlayPhase component**

Create `src/components/chapter/PlayPhase.tsx`:
- Wrapper that selects the correct game component based on `game.type`
- Passes game config and callbacks to the game component
- Handles the completion flow: game solved → clue reveal → chapter complete → next chapter button
- Dark navy background for the detective scene feel

- [ ] **Step 3: Create chapter page**

**Important:** `generateStaticParams` is a server-side function and cannot be in a `"use client"` file. Split into a server component (page.tsx) and a client component (ChapterClient.tsx).

Create `src/app/[locale]/chapters/[id]/page.tsx` (server component):
```typescript
import { routing } from "@/i18n/routing";
import { CHAPTER_ORDER } from "@/lib/gameState";
import ChapterClient from "./ChapterClient";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CHAPTER_ORDER.map((id) => ({ locale, id }))
  );
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ChapterClient id={id} />;
}
```

Create `src/app/[locale]/chapters/[id]/ChapterClient.tsx` (client component):
```typescript
"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useGameState } from "@/components/GameStateProvider";
import TopBar from "@/components/ui/TopBar";
import LearnPhase from "@/components/chapter/LearnPhase";
import PlayPhase from "@/components/chapter/PlayPhase";
import { getChapter } from "@/lib/chapters";
import { isChapterUnlocked, completeChapter, getNextChapter } from "@/lib/gameState";

export default function ChapterClient({ id }: { id: string }) {
  const locale = useLocale();
  const t = useTranslations("chapter");
  const { state, setState, loaded } = useGameState();
  const router = useRouter();
  const [phase, setPhase] = useState<"learn" | "play">("learn");
  const chapter = getChapter(locale, id);

  if (!loaded || !chapter) return null;

  if (!isChapterUnlocked(state, id)) {
    router.replace("/chapters");
    return null;
  }

  function handleGameComplete() {
    const newState = completeChapter(state, id);
    setState(newState);
  }

  function handleNextChapter() {
    const next = getNextChapter(id);
    if (next) {
      router.push(`/chapters/${next}`);
    } else {
      router.push("/certificate");
    }
  }

  return (
    <>
      <TopBar gameState={state} currentChapterId={id} />
      <main className="min-h-screen pt-14">
        {phase === "learn" ? (
          <LearnPhase
            chapter={chapter}
            onContinue={() => setPhase("play")}
          />
        ) : (
          <PlayPhase
            chapter={chapter}
            onComplete={handleGameComplete}
            onNext={handleNextChapter}
            isCompleted={state.completedChapters.includes(id)}
          />
        )}
      </main>
    </>
  );
}
```

- [ ] **Step 4: Verify in dev mode**

Navigate to `http://localhost:3000/en/chapters/prologue`.
Verify: Learn phase renders, "Continue" switches to Play phase.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add chapter page with learn and play phase flow"
```

---

## Task 10: Game Component — ClickExplore

**Accessibility requirement for ALL game components (Tasks 10-14):** Per spec, after completing a game interaction, focus must move to the result/clue reveal element. After chapter completion, focus moves to the "Continue" button. Use `useRef` and `ref.current?.focus()` in `useEffect` after state changes. All interactive elements must have `aria-label` attributes.

**Files:**
- Create: `src/components/game/ClickExplore.tsx`

- [ ] **Step 1: Build ClickExplore**

Create `src/components/game/ClickExplore.tsx`:
- Renders a background image (GitLab screenshot) with transparent clickable hotspot overlays
- Hotspots defined by `x, y, width, height` percentages from `ClickExploreElement`
- Clicking a wrong hotspot: shake animation + show feedback text + increment hint counter
- Clicking the correct hotspot: success animation + call `onSolved`
- Hotspots have subtle hover highlight (semi-transparent amber)
- Keyboard accessible: hotspots are buttons with aria-labels

Props:
```typescript
interface ClickExploreProps {
  elements: ClickExploreElement[];
  correctAnswer: string | string[];
  backgroundImage?: string;
  onSolved: () => void;
}
```

- [ ] **Step 2: Verify with Prologue chapter in dev mode**

- [ ] **Step 3: Commit**

```bash
git add src/components/game/ClickExplore.tsx
git commit -m "feat: add ClickExplore game component"
```

---

## Task 11: Game Component — DragMatch

**Files:**
- Create: `src/components/game/DragMatch.tsx`

- [ ] **Step 1: Build DragMatch**

Create `src/components/game/DragMatch.tsx`:
- Two columns: sources (left) and targets (right)
- Desktop: drag source items to matching targets using `@dnd-kit/core`
- Touch/keyboard: tap source to select (highlighted), then tap target to pair
- Correctly matched pairs: green highlight, connected line
- Wrong match: shake + hint
- All pairs matched: call `onSolved`
- Keyboard accessible: Tab between items, Enter to select/pair

Props:
```typescript
interface DragMatchProps {
  elements: DragMatchElement[];
  onSolved: () => void;
}
```

- [ ] **Step 2: Verify with chapter 1 in dev mode**

- [ ] **Step 3: Commit**

```bash
git add src/components/game/DragMatch.tsx
git commit -m "feat: add DragMatch game component with dnd-kit"
```

---

## Task 12: Game Component — SearchFind

**Files:**
- Create: `src/components/game/SearchFind.tsx`

- [ ] **Step 1: Build SearchFind**

Create `src/components/game/SearchFind.tsx`:
- Renders a file tree UI (folders that expand/collapse, files that can be clicked)
- Clicking a file shows its content in a preview panel
- The correct file contains the clue — clicking it triggers `onSolved`
- Wrong files show their content but with a hint from the mascot
- Tree uses indentation and folder/file icons (emoji: 📁📄)
- Keyboard accessible: arrow keys navigate tree, Enter opens

Props:
```typescript
interface SearchFindProps {
  elements: SearchFindElement[];
  correctAnswer: string | string[];
  onSolved: () => void;
}
```

- [ ] **Step 2: Verify with chapter 2 in dev mode**

- [ ] **Step 3: Commit**

```bash
git add src/components/game/SearchFind.tsx
git commit -m "feat: add SearchFind game component with file tree UI"
```

---

## Task 13: Game Component — ReadAnswer

**Files:**
- Create: `src/components/game/ReadAnswer.tsx`

- [ ] **Step 1: Build ReadAnswer**

Create `src/components/game/ReadAnswer.tsx`:
- Displays content text (simulated GitLab issue/MR content) in a card
- Below the content: a question with multiple choice options
- Selecting the wrong option: shake + hint, option grayed out
- Selecting the correct option: success animation + `onSolved`
- Content scrollable if long, question always visible

Props:
```typescript
interface ReadAnswerProps {
  elements: ReadAnswerElement[];
  correctAnswer: string | string[];
  onSolved: () => void;
}
```

- [ ] **Step 2: Verify with chapter 3 in dev mode**

- [ ] **Step 3: Commit**

```bash
git add src/components/game/ReadAnswer.tsx
git commit -m "feat: add ReadAnswer game component"
```

---

## Task 14: Game Component — PuzzleSolve

**Files:**
- Create: `src/components/game/PuzzleSolve.tsx`

- [ ] **Step 1: Build PuzzleSolve**

Create `src/components/game/PuzzleSolve.tsx`:
- Shows all collected clues in a summary panel at the top
- Below: multiple choice options for the final deduction
- Selecting wrong answer: shake + hint
- Selecting correct answer: dramatic reveal animation + `onSolved`
- This is the simplest game component

Props:
```typescript
interface PuzzleSolveProps {
  elements: PuzzleSolveElement[];
  collectedClues: { title: string; description: string; icon: string }[];
  onSolved: () => void;
}
```

- [ ] **Step 2: Verify with epilogue in dev mode**

- [ ] **Step 3: Commit**

```bash
git add src/components/game/PuzzleSolve.tsx
git commit -m "feat: add PuzzleSolve game component for epilogue"
```

---

## Task 15: Feedback Components — MascotHint & ClueReveal

**Files:**
- Create: `src/components/ui/MascotHint.tsx`
- Create: `src/components/ui/ClueReveal.tsx`

- [ ] **Step 1: Build MascotHint**

Create `src/components/ui/MascotHint.tsx`:
- Floating detective mascot (🕵️ emoji for now, can be replaced with illustration)
- Click to toggle hint bubble
- Hints shown in order from the chapter's hint array
- Speech bubble animation (slide in from bottom-right)
- `aria-live="polite"` for screen readers

Props:
```typescript
interface MascotHintProps {
  hints: string[];
  wrongAttempts: number;
}
```

- [ ] **Step 2: Build ClueReveal**

Create `src/components/ui/ClueReveal.tsx`:
- Full-screen overlay with dark backdrop
- "CLUE FOUND" banner with amber glow animation
- Clue card slides in: icon, title, description
- Narrative outro text below the clue
- "Continue" button to dismiss
- Uses Framer Motion for entrance animations
- Respects `prefers-reduced-motion` — falls back to simple fade

Props:
```typescript
interface ClueRevealProps {
  clue: { title: string; description: string; icon: string };
  narrative: string;
  onDismiss: () => void;
}
```

- [ ] **Step 3: Integrate both into PlayPhase**

Update `src/components/chapter/PlayPhase.tsx` to:
- Show MascotHint during gameplay with current hints and wrong attempt count
- Show ClueReveal when the game is solved (before marking chapter complete)

- [ ] **Step 4: Verify full chapter flow in dev mode**

Navigate through Prologue: Learn → Play → solve → Clue Reveal → Continue.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/MascotHint.tsx src/components/ui/ClueReveal.tsx src/components/chapter/PlayPhase.tsx
git commit -m "feat: add MascotHint and ClueReveal feedback components"
```

---

## Task 16: Certificate Page

**Files:**
- Create: `src/app/[locale]/certificate/page.tsx`
- Create: `src/components/ui/Certificate.tsx`

- [ ] **Step 1: Build Certificate component**

Create `src/components/ui/Certificate.tsx`:
- Printable certificate card with:
  - Title: "Certificate of Completion"
  - Body: personalized with player name
  - Date of completion
  - List of all collected clues with icons
  - Decorative border (CSS only)
- `@media print` styles: white background, no nav, full page
- Print button (hidden in print)

- [ ] **Step 2: Build certificate page**

Create `src/app/[locale]/certificate/page.tsx`:
- Checks that all chapters are completed — redirects to `/chapters` if not
- Shows case solved narrative animation
- Renders Certificate component
- Print button triggers `window.print()`

- [ ] **Step 3: Verify in dev mode**

Complete all chapters (or temporarily bypass lock), navigate to certificate page, verify print preview.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add certificate page with print support"
```

---

## Task 17: Animations & Polish

**Files:**
- Modify: various components

- [ ] **Step 1: Add page transition animations**

Add Framer Motion `AnimatePresence` and `motion.div` wrappers to:
- Phase transitions (learn → play) in chapter page
- Chapter page entrance
- Use `motion/react` imports (Framer Motion v11+ tree-shakeable API):
```typescript
import { motion, AnimatePresence } from "motion/react";
```
**Note:** All Framer Motion imports throughout the project should use `motion/react`, not `framer-motion`. This ensures tree-shaking and smaller bundles.

- [ ] **Step 2: Add wrong-answer shake animation**

Create a reusable shake animation via Tailwind keyframe or Framer Motion variant. Apply to all game components on wrong answers.

- [ ] **Step 3: Add confetti/sparkle on correct answer**

Simple CSS particle effect or lightweight confetti animation on correct answers. Keep it minimal — a few amber sparkles around the success element.

- [ ] **Step 4: Verify reduced-motion behavior**

In browser DevTools, enable `prefers-reduced-motion: reduce`. Verify:
- No shake animations
- No confetti
- Clue reveal uses simple fade
- Page transitions are instant

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add animations with reduced-motion support"
```

---

## Task 18: Reset Progress & Edge Cases

**Files:**
- Modify: `src/components/ui/TopBar.tsx`

- [ ] **Step 1: Add reset progress button to TopBar**

Add a settings/menu button to TopBar that reveals a "Reset Progress" option.
- Confirm dialog before resetting
- After reset, redirect to landing page
- Uses `resetState` from `useGameState`

- [ ] **Step 2: Handle edge cases**

- If player navigates to `/chapters` without a name, redirect to landing
- If player navigates to a chapter URL directly and it's locked, redirect to chapters
- If player navigates to certificate without completing all chapters, redirect to chapters

- [ ] **Step 3: Verify all edge cases in dev mode**

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add reset progress and navigation guards"
```

---

## Task 19: Unit Tests for Core Logic

**Files:**
- Create: `src/lib/__tests__/gameState.test.ts`
- Create: `src/lib/__tests__/chapters.test.ts`

- [ ] **Step 1: Install testing dependencies**

Run:
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

- [ ] **Step 2: Configure Vitest**

Create `vitest.config.ts`:
```typescript
import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

Add to `package.json` scripts:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 3: Write gameState unit tests**

Create `src/lib/__tests__/gameState.test.ts`:
```typescript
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
```

- [ ] **Step 4: Write chapters loader tests**

Create `src/lib/__tests__/chapters.test.ts`:
```typescript
import { describe, it, expect } from "vitest";
import { getChapters, getChapter } from "../chapters";
import { CHAPTER_ORDER } from "../gameState";

describe("chapters", () => {
  describe("getChapters", () => {
    it("returns chapters for each locale", () => {
      for (const locale of ["en", "zh", "de"]) {
        const chapters = getChapters(locale);
        expect(chapters).toHaveLength(7);
        expect(chapters.map((c) => c.id)).toEqual(CHAPTER_ORDER);
      }
    });

    it("falls back to English for unknown locale", () => {
      const chapters = getChapters("fr");
      expect(chapters).toHaveLength(7);
    });
  });

  describe("getChapter", () => {
    it("returns a specific chapter by id", () => {
      const chapter = getChapter("en", "prologue");
      expect(chapter).toBeDefined();
      expect(chapter!.id).toBe("prologue");
      expect(chapter!.title).toBeTruthy();
    });

    it("returns undefined for unknown id", () => {
      expect(getChapter("en", "nonexistent")).toBeUndefined();
    });
  });

  describe("chapter content structure", () => {
    it("every chapter has required fields", () => {
      const chapters = getChapters("en");
      for (const chapter of chapters) {
        expect(chapter.id).toBeTruthy();
        expect(chapter.title).toBeTruthy();
        expect(chapter.subtitle).toBeTruthy();
        expect(chapter.lesson.sections.length).toBeGreaterThan(0);
        expect(chapter.game.type).toBeTruthy();
        expect(chapter.game.hints.length).toBeGreaterThan(0);
        expect(chapter.game.elements.length).toBeGreaterThan(0);
        expect(chapter.clue.title).toBeTruthy();
        expect(chapter.narrative.intro).toBeTruthy();
        expect(chapter.narrative.outro).toBeTruthy();
      }
    });
  });
});
```

- [ ] **Step 5: Run tests**

Run:
```bash
npm test
```
Expected: All tests pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "test: add unit tests for gameState and chapters"
```

---

## Task 20: Static Export & Final Verification

**Files:**
- Modify: `next.config.ts` (if needed)

- [ ] **Step 1: Build static export**

Run:
```bash
npm run build
```
Expected: Successful build with static pages generated for all locales and chapter routes.

- [ ] **Step 2: Test static export locally**

Run:
```bash
npx serve out
```
Open the served URL. Verify:
- Root `/` redirects to `/en`
- Landing page works, name entry works
- All 3 locales work via language switcher
- Full game flow: prologue through epilogue
- Certificate prints correctly
- Reset progress works

- [ ] **Step 3: Test all 3 locales**

Switch to ZH and DE via language switcher. Verify:
- All text is translated
- Game content is in the correct language
- GitLab terms remain in English with localized explanations
- Language switch preserves current page

- [ ] **Step 4: Test mobile responsiveness**

Use browser DevTools to test at 375px (iPhone) and 768px (iPad) widths. Verify:
- Landing page readable and usable
- Case board scrollable
- Game interactions work (especially drag-match → tap-to-pair)
- TopBar doesn't overflow

- [ ] **Step 5: Run Lighthouse accessibility audit**

In Chrome DevTools > Lighthouse, run accessibility audit on:
- Landing page
- A chapter page (learn phase)
- A chapter page (play phase)
Target: 90+ accessibility score.

- [ ] **Step 6: Fix any issues found**

- [ ] **Step 7: Final commit**

```bash
git add -A
git commit -m "feat: verify static export and fix final issues"
```

---

## Task Summary

| Task | Description | Dependencies |
|------|-------------|-------------|
| 1 | Project scaffolding | None |
| 2 | i18n setup & routing | Task 1 |
| 3 | Types & game state | Task 1 |
| 4 | English chapter content | Task 3 |
| 5 | Chinese & German content | Task 4 |
| 6 | UI shell (TopBar, etc.) | Task 2, 3 |
| 7 | Landing page | Task 6 |
| 8 | Case board | Task 6, 4 |
| 9 | Chapter page shell | Task 6, 4 |
| 10 | ClickExplore game | Task 9 |
| 11 | DragMatch game | Task 9 |
| 12 | SearchFind game | Task 9 |
| 13 | ReadAnswer game | Task 9 |
| 14 | PuzzleSolve game | Task 9 |
| 15 | MascotHint & ClueReveal | Task 9 |
| 16 | Certificate page | Task 6 |
| 17 | Animations & polish | Tasks 10-16 |
| 18 | Reset progress & guards | Task 7 |
| 19 | Unit tests | Tasks 3, 4, 5 |
| 20 | Static export & verify | All |

**Parallelizable tasks:** Tasks 10-14 (all 5 game components) can be built in parallel. Task 16 (certificate) is independent of Tasks 10-15. Task 19 (tests) can run in parallel with Tasks 17-18. **Important:** Tasks 8-9 require Task 4 (English content JSON) to exist because `chapters.ts` statically imports it — do not start Tasks 8-9 before Task 4 completes.
