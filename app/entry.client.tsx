import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";
import { I18nProvider } from "@lingui/react";
import { initI18n, i18nInstance } from "./lib/i18n/i18n-instance";
import { defaultLocale, type Locale } from "./lib/i18n/config";

const locale = (document.documentElement.lang || defaultLocale) as Locale;
initI18n(locale)
  .then(() => {
    startTransition(() => {
      hydrateRoot(
        document,
        <StrictMode>
          <I18nProvider i18n={i18nInstance}>
            <HydratedRouter />
          </I18nProvider>
        </StrictMode>,
      );
    });
  })
  .catch((error) => {
    console.error("Failed to initialize i18n:", error);
    startTransition(() => {
      hydrateRoot(
        document,
        <StrictMode>
          <I18nProvider i18n={i18nInstance}>
            <HydratedRouter />
          </I18nProvider>
        </StrictMode>,
      );
    });
  });
