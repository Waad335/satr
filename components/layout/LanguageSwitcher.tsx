import Link from "next/link";
import { locales, localeNames, type Locale } from "@/lib/i18n/config";

type Props = {
  current: Locale;
  label: string;
};

/**
 * Plain links to the same page in the other language.
 * Uses the path, not a client-side state, so it works without JavaScript.
 */
export function LanguageSwitcher({ current, label }: Props) {
  return (
    <nav aria-label={label} className="flex items-center gap-1 text-sm">
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={`/${locale}`}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-md bg-accent px-3 py-1.5 font-semibold text-accent-ink"
                : "rounded-md px-3 py-1.5 text-text-muted underline-offset-4 hover:text-text hover:underline"
            }
          >
            {localeNames[locale]}
          </Link>
        );
      })}
    </nav>
  );
}
