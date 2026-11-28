export const locales = ["ar", "en"] as const;

export type Locale = (typeof locales)[number];

/** Arabic is the default: SATR's primary audience and first-class experience. */
export const defaultLocale: Locale = "ar";

export const localeDirection: Record<Locale, "rtl" | "ltr"> = {
  ar: "rtl",
  en: "ltr",
};

export const localeNames: Record<Locale, string> = {
  ar: "العربية",
  en: "English",
};

export const LOCALE_COOKIE = "satr-locale";

export function isLocale(value: string | null | undefined): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
