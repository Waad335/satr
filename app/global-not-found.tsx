import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { headers } from "next/headers";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { defaultLocale, isLocale, localeDirection, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-loaded",
  display: "swap",
});

async function currentLocale(): Promise<Locale> {
  // proxy.ts forwards the locale when the URL has one.
  const requested = (await headers()).get("x-satr-locale");
  return isLocale(requested) ? requested : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await currentLocale());
  return { title: dict.notFound.title, robots: { index: false, follow: false } };
}

// Used for paths that match no route at all.
export default async function GlobalNotFound() {
  const locale = await currentLocale();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={localeDirection[locale]} className={plex.variable}>
      <body>
        <a href="#main-content" className="skip-link">
          {dict.a11y.skipToContent}
        </a>
        <main id="main-content" tabIndex={-1} className="mx-auto max-w-xl px-4 py-24 text-center outline-none sm:px-6">
          <h1 className="text-3xl font-bold text-text">{dict.notFound.title}</h1>
          <p className="mt-4 text-text-muted">{dict.notFound.body}</p>
          <Link
            href={`/${locale}`}
            className="mt-8 inline-flex rounded-xl bg-accent px-5 py-3 font-semibold text-accent-ink hover:brightness-110"
          >
            {dict.notFound.back}
          </Link>
        </main>
      </body>
    </html>
  );
}
