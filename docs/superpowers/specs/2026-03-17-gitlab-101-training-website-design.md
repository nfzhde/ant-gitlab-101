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
| **Ch 5: The Solution** | Wiki & documentation — finding docs, understanding project wikis | Find the recovery instructions in the project wiki | The recovery procedure |
| **Epilogue** | Recap & certificate | Solve the mystery — present your findings | Completion certificate |

Each chapter follows: **Learn (short lesson) → Play (detective scene) → Reward (clue + story progression)**

---

## UI & Page Structure

### Pages

- **`/`** — Landing page: hero illustration (detective theme), "Start Investigation" CTA, language switcher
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
| **Click to explore** | Click on areas of a simulated GitLab screen to "investigate" — correct areas reveal information, wrong areas give hints | Prologue, Ch 1 |
| **Drag & match** | Match GitLab concepts to their descriptions or icons | Ch 1, Ch 3 |
| **Search & find** | Navigate a simplified file tree or list, click to open items, find the one containing the clue | Ch 2 |
| **Read & answer** | Read through realistic but simplified GitLab content, then answer questions about what you found | Ch 3, Ch 4 |
| **Puzzle solve** | Combine collected clues to reach a conclusion — the final deduction | Ch 5, Epilogue |

### Game State & Progress

- State stored in `localStorage` — no backend
- Tracks: current chapter, completed chapters, collected clues, player name (entered at start)
- Chapters locked until previous one is completed
- Learn phase must be read through before Play phase unlocks (simple "Continue" gate)

### Feedback & Rewards

- **Wrong answer**: Gentle shake animation + hint from the detective mascot — no penalties, unlimited retries
- **Correct answer**: Confetti/sparkle animation + clue reveal with "CLUE FOUND" banner
- **Chapter complete**: Clue added to the case board with story recap
- **All complete**: Full case board animation, mystery solved narrative, printable/downloadable certificate

### Difficulty

- No difficulty levels for 101 — designed to be completable by anyone
- Hints always available (click the mascot)
- Future advanced mode (simulated GitLab UI) serves as "hard mode"

---

## Technical Architecture

### Stack

- **Next.js 14+** with App Router
- **Static export** (`output: 'export'`) — no server required
- **next-intl** for i18n (EN/ZH/DE)
- **Tailwind CSS** for styling
- **Framer Motion** for animations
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

### Content/Presentation Separation

Chapter content lives in JSON files per locale. Each chapter JSON contains:
- Lesson text and illustration references
- Game scene configuration (interaction type, correct answers, hints, clue data)
- Story narrative text

This separation means a future "Advanced Mode" only needs to swap the game components — the content layer stays identical.

### Static Export Constraints

- No API routes, no server components that fetch at runtime
- All game logic is client-side
- Images bundled or referenced from `public/`
- Deployable anywhere: GitLab Pages, Nginx, S3, etc.

---

## i18n Strategy

### Approach

- **next-intl** with pathname-based routing: `/en/chapters`, `/zh/chapters`, `/de/chapters`
- Default locale: `en`, redirect `/` to `/en`
- Language switcher in top bar — persists selection to `localStorage`, preserves current page position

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

## Future Extensibility

### Advanced Mode (Simulated GitLab UI)

Because content is separated from presentation, adding a simulated GitLab UI mode requires:
1. New game components that render realistic GitLab screens
2. A mode toggle (standard vs. advanced) that swaps the game component set
3. Same chapter content, story, and progression logic

### 201/301 Courses

The chapter-based structure naturally supports additional courses. New courses would be separate chapter sets with their own story, reusing the same game components and infrastructure.
