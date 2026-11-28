import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = { locale: Locale; dict: Dictionary };

export function SiteHeader({ locale, dict }: Props) {
  return (
    <header className="border-b border-border/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href={`/${locale}`}
          className="group flex flex-col rounded-md leading-tight"
          aria-label={`${dict.brand.name} — ${dict.brand.tagline}`}
        >
          <span className="text-xl font-bold tracking-tight text-text group-hover:text-accent">
            {dict.brand.name}
          </span>
          <span className="text-xs text-text-muted">{dict.brand.tagline}</span>
        </Link>
        <LanguageSwitcher current={locale} label={dict.a11y.languageLabel} />
      </div>
    </header>
  );
}
