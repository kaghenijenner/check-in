"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { getPathname, routing, usePathname } from "@/i18n/routing";
import {
  getBrowserLocale,
  getManualLocalePreference,
} from "@/i18n/locale-preference";

export default function BrowserLanguageDetector() {
  const currentLocale = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    // A language chosen in the switcher always takes precedence.
    if (getManualLocalePreference()) return;

    const browserLocale = getBrowserLocale();

    if (browserLocale === currentLocale) return;

    // Keep explicit links to non-default locales intact. This mainly handles
    // visitors who land on the default locale with another browser language.
    if (currentLocale !== routing.defaultLocale) return;

    window.location.replace(
      getPathname({ href: pathname, locale: browserLocale }),
    );
  }, [currentLocale, pathname]);

  return null;
}
