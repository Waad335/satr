import "server-only";
import { ar } from "./dictionaries/ar";
import { en } from "./dictionaries/en";
import type { Locale } from "./config";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
