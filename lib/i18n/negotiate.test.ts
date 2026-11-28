import { describe, expect, it } from "vitest";
import { negotiateLocale } from "./negotiate";

describe("negotiateLocale", () => {
  it("defaults to Arabic when nothing is known", () => {
    expect(negotiateLocale(undefined, undefined)).toBe("ar");
    expect(negotiateLocale(null, null)).toBe("ar");
  });

  it("respects an explicit cookie choice over the browser language", () => {
    expect(negotiateLocale("ar-EG,ar;q=0.9", "en")).toBe("en");
    expect(negotiateLocale("en-US", "ar")).toBe("ar");
  });

  it("ignores an invalid cookie value", () => {
    expect(negotiateLocale("en-US", "fr")).toBe("en");
  });

  it("picks the highest-quality supported language", () => {
    expect(negotiateLocale("fr-FR;q=0.9,en-US;q=0.8,ar;q=0.7")).toBe("en");
    expect(negotiateLocale("fr-FR,ar-EG;q=0.5,en;q=0.4")).toBe("ar");
  });

  it("matches regional tags to their primary language", () => {
    expect(negotiateLocale("en-GB")).toBe("en");
    expect(negotiateLocale("AR-eg")).toBe("ar");
  });

  it("falls back to the default when no supported language is offered", () => {
    expect(negotiateLocale("fr-FR,de;q=0.8")).toBe("ar");
  });

  it("skips languages with q=0", () => {
    expect(negotiateLocale("en;q=0,ar;q=0.1")).toBe("ar");
  });

  it("tolerates malformed headers", () => {
    expect(negotiateLocale(";;;,,q=abc,en;q=oops")).toBe("ar");
    expect(negotiateLocale("   ")).toBe("ar");
  });
});
