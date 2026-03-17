import { routing } from "@/i18n/routing";
import { CHAPTER_ORDER } from "@/lib/gameState";
import { setRequestLocale } from "next-intl/server";
import ChapterClient from "./ChapterClient";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CHAPTER_ORDER.map((id) => ({ locale, id }))
  );
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  return <ChapterClient id={id} />;
}
