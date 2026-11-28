import type { Metadata } from "next";
import { FeatureCard } from "@/components/home/FeatureCard";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(isLocale(lang) ? lang : defaultLocale);
  return { title: dict.brand.name, description: dict.meta.description };
}

export default async function HomePage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = getDictionary(locale);
  const { home } = dict;

  return (
    <>
      <section aria-labelledby="hero-title" className="mx-auto max-w-5xl px-4 pb-10 pt-14 sm:px-6 sm:pt-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">{dict.brand.tagline}</p>
        <h1 id="hero-title" className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-text sm:text-5xl">
          {home.heroTitle}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted">{home.heroBody}</p>
      </section>

      <section aria-labelledby="cards-title" className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 id="cards-title" className="mb-6 text-xl font-semibold text-text">
          {home.cardsTitle}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {(["message", "link", "job", "sos"] as const).map((key) => (
            <li key={key}>
              <FeatureCard
                title={home.cards[key].title}
                body={home.cards[key].body}
                comingSoonLabel={home.comingSoon}
                headingLevel={2}
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="principles-title" className="mx-auto mt-20 max-w-5xl px-4 sm:px-6">
        <h2 id="principles-title" className="mb-6 text-xl font-semibold text-text">
          {home.principlesTitle}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {home.principles.map((principle) => (
            <li key={principle.title} className="rounded-2xl border border-border/70 p-6">
              <h3 className="text-lg font-semibold text-text">{principle.title}</h3>
              <p className="mt-2 leading-relaxed text-text-muted">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
