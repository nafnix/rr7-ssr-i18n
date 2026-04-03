import { useFetcher, useRouteLoaderData } from "react-router";
import { activateLocale } from "~/lib/i18n/i18n-instance";
import {
  defaultLocale,
  LOCALE_NAME,
  localeNames,
  supportedLocales,
  type Locale,
} from "../lib/i18n/config";
import { useState } from "react";

export function LanguageSwitcher() {
  const { locale: routeLocale } = useRouteLoaderData("root") ?? {
    locale: defaultLocale,
  };
  const fetcher = useFetcher();
  const [locale, setLocale] = useState(routeLocale);

  async function changeLanguage(locale: Locale) {
    try {
      await activateLocale(locale);
      await fetcher.submit(
        { [LOCALE_NAME]: locale },
        { method: "POST", action: "/change-language" },
      );
      setLocale(locale);
    } catch (error) {
      console.error("Failed to change language:", error);
    }
  }

  return (
    <div className="flex items-center gap-1 rounded-lg bg-gray-100/80 p-1 backdrop-blur-sm dark:bg-gray-800/80">
      {supportedLocales.map((loc) => (
        <button
          key={loc}
          onClick={() => changeLanguage(loc)}
          className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
            locale === loc
              ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-gray-100"
              : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          }`}
        >
          {localeNames[loc]}
        </button>
      ))}
    </div>
  );
}
