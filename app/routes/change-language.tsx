import { data } from "react-router";
import { defaultLocale, LOCALE_NAME, type Locale } from "~/lib/i18n/config";
import { localeCookieHeader } from "~/lib/i18n/locale-cookie";
import type { Route } from "./+types/change-language";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const locale = (formData.get(LOCALE_NAME) as Locale) || defaultLocale;

  return data(null, { headers: await localeCookieHeader(locale) });
}
