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
