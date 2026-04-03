import { setupI18n, type Messages } from "@lingui/core";
import { supportedLocales, defaultLocale, type Locale } from "./config";

export function createI18nInstance(locale: Locale, messages: Messages) {
  return setupI18n({ locale, messages: { [locale]: messages } });
}

export const loadMessages = async (locale: Locale): Promise<Messages> => {
  if (!supportedLocales.includes(locale)) {
    locale = defaultLocale;
  }

  const { messages } = await import(`../../locales/${locale}.po`);
  return messages;
};
