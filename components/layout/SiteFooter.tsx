import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

type Props = { locale: Locale; dict: Dictionary };

export function SiteFooter({ locale, dict }: Props) {
  return (
    <footer className="mt-20 border-t border-border/60 bg-surface/40">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-text-muted sm:px-6">
        <p className="max-w-prose leading-relaxed">{dict.footer.line}</p>
        <nav aria-label={dict.footer.privacy} className="flex flex-wrap gap-x-6 gap-y-2">
          <Link className="underline-offset-4 hover:text-text hover:underline" href={`/${locale}/privacy`}>
            {dict.footer.privacy}
          </Link>
          <Link className="underline-offset-4 hover:text-text hover:underline" href={`/${locale}/terms`}>
            {dict.footer.terms}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
