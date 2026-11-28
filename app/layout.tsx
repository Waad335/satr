import { headers } from "next/headers";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { defaultLocale, isLocale, localeDirection, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import "./globals.css";

// Arabic-first font with Latin glyphs, self-hosted at build time (no runtime request to Google).
const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-loaded",
  display: "swap",
});

/**
 * Root layout. It owns <html lang dir> and <body> so that every response, including
 * not-found pages, has the right language and direction. proxy.ts forwards the locale
 * from the URL as the x-satr-locale request header.
 */
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const requested = (await headers()).get("x-satr-locale");
  const locale: Locale = isLocale(requested) ? requested : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={localeDirection[locale]} className={plex.variable}>
      <body>
        <a href="#main-content" className="skip-link">
          {dict.a11y.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
