import { parseAcceptLanguage } from "intl-parse-accept-language";
import {
  defaultLocale,
  type Locale,
  LOCALE_NAME,
  supportedLocales,
} from "./config";
import { localeCookie } from "./locale-cookie";

export const detectLocale = async (request: Request) => {
  const url = new URL(request.url);
  const urlLocale = url.searchParams.get(LOCALE_NAME);
  if (urlLocale && isSupportedLocale(urlLocale)) return urlLocale;

  const cookieLocale = await localeCookie.parse(request.headers.get("Cookie"));
  if (cookieLocale && isSupportedLocale(cookieLocale)) return cookieLocale;

  const acceptLanguage = request.headers.get("Accept-Language");
  if (acceptLanguage) {
    const preferredLocales = parseAcceptLanguage(acceptLanguage, {
      validate: Intl.DateTimeFormat.supportedLocalesOf,
      ignoreWildcard: true,
    });

    const matchedLocales = preferredLocales.find(isSupportedLocale);
    if (matchedLocales) return matchedLocales as Locale;
  }

  return defaultLocale;
};

function isSupportedLocale(locale: string): locale is Locale {
  return supportedLocales.includes(locale as Locale);
}
