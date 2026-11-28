import { describe, expect, it } from "vitest";
import { ar } from "./dictionaries/ar";
import { en } from "./dictionaries/en";

type Json = string | number | Json[] | { [key: string]: Json };

/** Flattens an object to dotted key paths, e.g. "home.cards.link.title". */
function leafPaths(value: Json, prefix = ""): Record<string, string> {
  if (typeof value === "string") return { [prefix]: value };
  if (Array.isArray(value)) {
    return Object.assign({}, ...value.map((item, i) => leafPaths(item, `${prefix}[${i}]`)));
  }
  if (typeof value === "object" && value !== null) {
    return Object.assign({}, ...Object.entries(value).map(([k, v]) => leafPaths(v, prefix ? `${prefix}.${k}` : k)));
  }
  return {};
}

const arabicLetters = /[؀-ۿ]/;
const latinLetters = /[A-Za-z]/;

describe("dictionaries", () => {
  const arLeaves = leafPaths(ar as unknown as Json);
  const enLeaves = leafPaths(en as unknown as Json);

  it("have identical key paths in Arabic and English", () => {
    expect(Object.keys(arLeaves).sort()).toEqual(Object.keys(enLeaves).sort());
  });

  it("have no empty strings", () => {
    for (const [key, value] of [...Object.entries(arLeaves), ...Object.entries(enLeaves)]) {
      expect(value.trim(), key).not.toBe("");
    }
  });

  it("keep Arabic copy in Arabic script (no English-only strings in ar)", () => {
    for (const [key, value] of Object.entries(arLeaves)) {
      // The brand name "ستر" is Arabic already; only the English brand ("SATR") is Latin.
      if (key === "brand.name") continue;
      expect(arabicLetters.test(value), `ar ${key} should contain Arabic script`).toBe(true);
    }
  });

  it("keep English copy free of Arabic script", () => {
    for (const [key, value] of Object.entries(enLeaves)) {
      expect(arabicLetters.test(value), `en ${key} should not contain Arabic`).toBe(false);
      expect(latinLetters.test(value), `en ${key} should contain Latin letters`).toBe(true);
    }
  });

  it("never describes a result as guaranteed safe in English", () => {
    const all = Object.values(enLeaves).join(" ").toLowerCase();
    expect(all).not.toMatch(/\bis safe\b|\bguaranteed safe\b|\b100% safe\b/);
  });
});
