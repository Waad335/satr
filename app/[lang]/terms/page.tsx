import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/ui/LegalPage";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: getDictionary(lang).legal.terms.title };
}

export default async function TermsPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { legal } = getDictionary(lang);
  return (
    <LegalPage title={legal.terms.title} draftNotice={legal.draftNotice} sections={legal.terms.sections} />
  );
}
