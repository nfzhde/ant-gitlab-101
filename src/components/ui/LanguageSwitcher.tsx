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
