import { routing } from "@/i18n/routing";

export const LOCALE_PREFERENCE_STORAGE_KEY = "check-in-locale-preference";

type Locale = (typeof routing.locales)[number];

export function getSupportedLocale(locale?: string): Locale | undefined {
  if (!locale) return undefined;

  const normalizedLocale = locale.toLowerCase();

  return routing.locales.find(
    (supportedLocale) =>
      normalizedLocale === supportedLocale ||
      normalizedLocale.startsWith(`${supportedLocale}-`),
  );
}

export function getBrowserLocale(): Locale {
  if (typeof navigator === "undefined") {
    return routing.defaultLocale;
  }

  const browserLocales =
    navigator.languages?.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const browserLocale of browserLocales) {
    const supportedLocale = getSupportedLocale(browserLocale);
    if (supportedLocale) return supportedLocale;
  }

  return routing.defaultLocale;
}

export function getManualLocalePreference(): Locale | undefined {
  if (typeof window === "undefined") return undefined;

  try {
    const storedLocale = window.localStorage.getItem(
      LOCALE_PREFERENCE_STORAGE_KEY,
    );
    return getSupportedLocale(storedLocale ?? undefined);
  } catch {
    return undefined;
  }
}

export function setManualLocalePreference(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_PREFERENCE_STORAGE_KEY, locale);
  } catch {
    // The language switch still works if storage is unavailable.
  }
}
