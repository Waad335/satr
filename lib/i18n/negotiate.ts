import { defaultLocale, isLocale, type Locale } from "./config";

/**
 * Chooses a locale for a request that has no locale in its path.
 * Priority: explicit user choice (cookie) → Accept-Language → default.
 * Pure function so it can be unit-tested without a request object.
 */
export function negotiateLocale(
  acceptLanguage: string | null | undefined,
  cookieValue?: string | null,
): Locale {
  if (isLocale(cookieValue)) return cookieValue;

  if (acceptLanguage) {
    const ranked = acceptLanguage
      .split(",")
      .map((part) => {
        const [tag = "", ...params] = part.trim().split(";");
        const qParam = params.find((p) => p.trim().startsWith("q="));
        const q = qParam ? Number(qParam.trim().slice(2)) : 1;
        return { tag: tag.trim().toLowerCase(), q: Number.isFinite(q) ? q : 0 };
      })
      .filter((entry) => entry.tag.length > 0 && entry.q > 0)
      .sort((a, b) => b.q - a.q);

    for (const { tag } of ranked) {
      const primary = tag.split("-")[0] ?? "";
      if (isLocale(primary)) return primary;
    }
  }

  return defaultLocale;
}
