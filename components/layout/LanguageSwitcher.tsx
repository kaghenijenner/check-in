"use client";

import { useLocale, useTranslations } from "next-intl";
import { getPathname, routing, usePathname } from "@/i18n/routing";
import { setManualLocalePreference } from "@/i18n/locale-preference";

const localeNames: Record<string, string> = {
  en: "English",
  fr: "Français",
};

export default function LanguageSwitcher() {
  const t = useTranslations("Navigation");
  const currentLocale = useLocale();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    if (newLocale === currentLocale) return;

    const locale = newLocale as (typeof routing.locales)[number];
    const newPathname = getPathname({ href: pathname, locale });

    setManualLocalePreference(locale);

    // Use a full navigation so the server renders the selected locale.
    // The next-intl middleware handles persisting the locale cookie.
    window.location.href = newPathname;
  };

  return (
    <div>
      <select
        aria-label={t("language")}
        onChange={(e) => switchLocale(e.target.value)}
        value={currentLocale}
        className="border border-gray-300 rounded-md p-2  text-sm bg-slate-950/40"
      >
        {routing.locales.map((locale) => (
          <option key={locale} value={locale}>
            {localeNames[locale] ?? locale.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
}
