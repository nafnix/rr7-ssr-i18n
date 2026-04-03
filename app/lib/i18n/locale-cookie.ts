import { createCookie } from "react-router";
import { LOCALE_NAME, type Locale } from "./config";

export const LOCALE_COOKIE_OPTIONS = {
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  httpOnly: true,
  maxAge: 60 * 60 * 24 * 365, // 1 年
};

export const localeCookie = createCookie(LOCALE_NAME, LOCALE_COOKIE_OPTIONS);

export async function localeCookieHeader(locale: Locale) {
  return { "Set-Cookie": await localeCookie.serialize(locale) };
}
