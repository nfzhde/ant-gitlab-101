# GitLab 101 Training Website — Design Spec

## Overview

An interactive, gamified training website that teaches non-technical employees the basics of navigating GitLab in read-only mode. Built as a detective mystery ("The Vanishing Release") where users find clues across GitLab features to solve a case.

**Target audience:** Completely non-technical staff (HR, marketing, finance, legal) with zero version control or developer tool experience.

**Learning goal (101 scope):** Confidently browse projects, read files, view issues/tickets, and find documentation in GitLab.

**Future scope:** 201 and 301 courses for light collaboration and full workflow. An "Advanced Mode" with a simulated GitLab UI environment is planned as a future extension.

---

## Story & Learning Structure

### The Mystery: "The Vanishing Release"

A critical project release has disappeared from GitLab. The company's most important product launch is at risk. The player, a newly hired consultant, must navigate GitLab to trace what happened by finding 5 clues scattered across different GitLab features.

It turns out to be an accidental merge — not sabotage. The tone is lighthearted and encouraging throughout.

### Chapters

| Chapter | GitLab Concept | Detective Scene | Clue Found |
|---------|---------------|-----------------|------------|
| **Prologue** | What is GitLab? (overview, why it exists) | Receive the case briefing — a mysterious email with a link to the company's GitLab | Context setting |
| **Ch 1: The Scene** | Projects & navigation — browsing groups, projects, the sidebar | Explore the project page to find which project the release belonged to | A suspicious commit message |
| **Ch 2: The Evidence** | Files & repository — browsing files, reading READMEs, understanding file structure | Search through the repository files for a hidden note left by the culprit | A coded message in a file |
| **Ch 3: The Witnesses** | Issues & comments — reading issues, following discussions | Read through issue threads to find who last discussed the release | A witness account pointing to a team member |
| **Ch 4: The Trail** | Merge requests — understanding what MRs are, reading MR descriptions and changes | Review merge requests to find the one that removed the release | The exact MR that caused the problem |
| **Ch 5: The Solution** | Wiki & documentation — finding docs, understanding project wikis | Search & find: navigate the project wiki to locate the recovery instructions | The recovery procedure |
| **Epilogue** | Recap & certificate | Puzzle solve: review all clues and select the correct conclusion from multiple choices | Completion certificate |

Each chapter follows: **Learn (short lesson) → Play (detective scene) → Reward (clue + story progression)**

---

## UI & Page Structure

### Pages

- **`/[locale]`** — Landing page: hero illustration (detective theme), player name entry, "Start Investigation" CTA. Root `/` detects browser language and redirects to the matching locale (fallback: `/en`).
- **`/[locale]/chapters`** — Chapter map: visual progress tracker showing chapters as a "case board" (detective string-and-pins board aesthetic)
- **`/[locale]/chapters/[id]`** — Chapter page with two phases:
  - **Learn phase**: illustrated lesson with short text, analogies, annotated screenshots
  - **Play phase**: interactive detective scene (the game)
- **`/[locale]/certificate`** — Completion certificate with the player's name and date

### Layout & Navigation

- Persistent top bar: logo, chapter progress indicator (dots), language switcher
- No sidebar — linear and focused
- Chapter-internal navigation: "Continue" button advances from Learn → Play → next chapter
- Back navigation allowed; forward gated by completion

### Visual Style (Duolingo × Detective)

- **Color palette**: Deep navy background for detective scenes, warm off-white for lessons, accent colors (amber for clues, green for success, red for wrong answers)
- **Typography**: Rounded, friendly sans-serif (e.g., Nunito)
- **Illustrations**: Cartoon detective character as guide/mascot — appears in lessons and scenes
- **Animations**: Subtle transitions between phases, clue "discovery" animation (glow + reveal), progress celebrations
- **Responsive**: Mobile-first, works on phones/tablets, touch-friendly interactions

---

## Game Mechanics & Interactions

### Interaction Types

| Interaction | Description | Used In |
|---|---|---|
| **Click to explore** | Click on hotspot areas of annotated GitLab screenshots to "investigate" — correct areas reveal information, wrong areas give hints. Screenshots are static images with transparent clickable overlay zones. | Prologue, Ch 1 |
| **Drag & match** | Match GitLab concepts to their descriptions or icons. On desktop: drag-and-drop via `@dnd-kit/core`. On touch devices: tap-to-select pairing (tap source, then tap target). | Ch 1, Ch 3 |
| **Search & find** | Navigate a simplified file tree or list, click to open items, find the one containing the clue | Ch 2 |
| **Read & answer** | Read through realistic but simplified GitLab content, then answer questions about what you found | Ch 3, Ch 4 |
| **Puzzle solve** | Multiple-choice deduction: given the collected clues, select the correct conclusion from 3-4 options. Simple and bounded — not a freeform puzzle. | Epilogue |

### Game State & Progress

- State stored in `localStorage` — no backend
- Tracks: current chapter, completed chapters, collected clues, player name (entered on landing page)
- Chapters locked until previous one is completed
- Learn phase must be read through before Play phase unlocks (simple "Continue" gate)
- "Reset progress" button available in settings/menu for replaying
- If `localStorage` is unavailable (private browsing, disabled), state is kept in memory for the session with a warning that progress won't persist across visits

### Feedback & Rewards

- **Wrong answer**: Gentle shake animation + hint from the detective mascot — no penalties, unlimited retries
- **Correct answer**: Confetti/sparkle animation + clue reveal with "CLUE FOUND" banner
- **Chapter complete**: Clue added to the case board with story recap
- **All complete**: Full case board animation, mystery solved narrative, printable/downloadable certificate (styled HTML print view via `@media print` CSS — no PDF library needed)

### Difficulty

- No difficulty levels for 101 — designed to be completable by anyone
- Hints always available (click the mascot)
- Future advanced mode (simulated GitLab UI) serves as "hard mode"

---

## Technical Architecture

### Stack

- **Next.js 15** with App Router
- **Static export** (`output: 'export'`) — no server required
- **next-intl** for i18n (EN/ZH/DE)
- **Tailwind CSS** for styling
- **Framer Motion** (`motion/mini` for smaller bundle) for animations
- **@dnd-kit/core** for drag-and-drop interactions
- **localStorage** for game state persistence

### Project Structure

```
src/
  app/
    [locale]/
      page.tsx              # Landing
      chapters/
        page.tsx            # Chapter map (case board)
        [id]/
          page.tsx          # Chapter (learn + play)
      certificate/
        page.tsx            # Completion certificate
      layout.tsx            # Locale layout with top bar
    layout.tsx              # Root layout
  components/
    game/
      ClickExplore.tsx      # Click-to-investigate interaction
      DragMatch.tsx         # Drag and match interaction
      SearchFind.tsx        # File tree navigation interaction
      ReadAnswer.tsx        # Read and answer questions
      PuzzleSolve.tsx       # Final deduction puzzle
    ui/
      TopBar.tsx            # Nav bar with progress + language switcher
      MascotHint.tsx        # Detective mascot hint bubble
      ClueReveal.tsx        # Clue discovery animation
      ProgressDots.tsx      # Chapter progress indicator
      Certificate.tsx       # Printable certificate
    chapter/
      LearnPhase.tsx        # Lesson content renderer
      PlayPhase.tsx         # Game scene wrapper
  content/
    en/
      chapters.json         # All chapter content: lessons + game data
      ui.json               # Shared UI strings
    zh/
      chapters.json
      ui.json
    de/
      chapters.json
      ui.json
  lib/
    gameState.ts            # localStorage read/write for progress
    types.ts                # TypeScript types for chapters, clues, game state
  i18n/
    request.ts              # next-intl config
    routing.ts              # Locale routing config
```

### Content Schema

The `chapters.json` file per locale is an array of chapter objects:

```typescript
// lib/types.ts

interface Chapter {
  id: string;                    // "prologue" | "ch1" | "ch2" | ... | "epilogue"
  title: string;                 // "The Scene"
  subtitle: string;              // "Projects & Navigation"
  lesson: {
    sections: {
      heading: string;
      body: string;              // Supports simple markdown (bold, links)
      illustration?: string;     // Filename in public/illustrations/
    }[];
  };
  game: {
    type: "click-explore" | "drag-match" | "search-find" | "read-answer" | "puzzle-solve";
    instruction: string;         // "Click on the project that contains the release"
    hints: string[];             // Mascot hints, shown in order on wrong attempts
    elements: GameElement[];     // Interaction-specific data (see below)
    correctAnswer: string | string[];  // Element ID(s) that solve the scene
  };
  clue: {
    title: string;               // "A Suspicious Commit"
    description: string;         // What the clue reveals
    icon: string;                // Emoji or illustration reference
  };
  narrative: {
    intro: string;               // Story text before the scene
    outro: string;               // Story text after finding the clue
  };
}

// GameElement varies by game type:
// click-explore: { id, label, x, y, width, height, feedback }
// drag-match:    { id, source, target }
// search-find:   { id, name, type: "file"|"folder", children?, content? }
// read-answer:   { id, content, question, options: {id, text}[] }
// puzzle-solve:  { id, text, isCorrect }

interface GameState {
  playerName: string;
  currentChapter: string;
  completedChapters: string[];
  collectedClues: string[];      // Chapter IDs where clue was found
  locale: string;
}
```

### Content/Presentation Separation

Chapter content lives in JSON files per locale. Each chapter JSON follows the schema above. This separation means a future "Advanced Mode" only needs to swap the game components — the content layer stays identical.

### Static Export Constraints

- No API routes, no server components that fetch at runtime
- All game logic is client-side
- Images bundled or referenced from `public/`
- Deployable anywhere: GitLab Pages, Nginx, S3, etc.

---

## i18n Strategy

### Approach

- **next-intl** with pathname-based routing: `/en/chapters`, `/zh/chapters`, `/de/chapters`
- Root `/` detects browser language (`navigator.language`) and redirects to matching locale (fallback: `/en`)
- Language switcher in top bar — persists selection to `localStorage`, preserves current page position
- Static export requires `generateStaticParams` for all `[locale]` and `[locale]/chapters/[id]` routes

### Content Translation

- All user-facing text in `content/{locale}/chapters.json` and `content/{locale}/ui.json`
- All three languages need human-authored or human-reviewed translations

### Translation Scope

| Content | Translated? |
|---|---|
| Lesson text & analogies | Yes — per locale JSON |
| Game instructions & hints | Yes |
| Story dialogue & narrative | Yes |
| UI chrome (buttons, labels) | Yes |
| GitLab terminology (e.g., "Merge Request") | Kept in English with localized explanation in parentheses |

GitLab terms stay in English because that's what users will see in the real GitLab UI.

---

## Accessibility

- **Keyboard navigation**: All interactive elements reachable via Tab, activated via Enter/Space. Drag-and-match falls back to tap-to-select pairing, which is inherently keyboard-accessible (Tab to source, Enter to select, Tab to target, Enter to pair).
- **Screen readers**: All game elements have descriptive `aria-label` attributes. Clue reveals and feedback messages use `aria-live="polite"` regions. Chapter progress announced via `aria-current`.
- **Color contrast**: All text meets WCAG 2.1 AA contrast ratio (4.5:1 minimum). Feedback does not rely solely on color — wrong answers include text + icon, not just red highlighting.
- **Reduced motion**: Respect `prefers-reduced-motion` — disable confetti, shake, and transition animations. Clue reveals use a simple fade instead of glow effects.
- **Focus management**: After completing a game interaction, focus moves to the result/clue reveal. After chapter completion, focus moves to the "Continue" button.

---

## Future Extensibility

### Advanced Mode (Simulated GitLab UI)

Because content is separated from presentation, adding a simulated GitLab UI mode requires:
1. New game components that render realistic GitLab screens
2. A mode toggle (standard vs. advanced) that swaps the game component set
3. Same chapter content, story, and progression logic

### 201/301 Courses

The chapter-based structure naturally supports additional courses. New courses would be separate chapter sets with their own story, reusing the same game components and infrastructure.
