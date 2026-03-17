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
