import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "./contrast";
import { tokens } from "./tokens";

const css = readFileSync(path.join(import.meta.dirname, "../../app/globals.css"), "utf8");

describe("design tokens", () => {
  it("are mirrored exactly in app/globals.css", () => {
    const cssVarMap: Record<string, string> = {
      bg: "--color-bg",
      surface: "--color-surface",
      surfaceRaised: "--color-surface-raised",
      border: "--color-border",
      text: "--color-text",
      textMuted: "--color-text-muted",
      accent: "--color-accent",
      accentInk: "--color-accent-ink",
      warn: "--color-warn",
      danger: "--color-danger",
    };
    for (const [token, cssVar] of Object.entries(cssVarMap)) {
      const value = tokens[token as keyof typeof tokens].toLowerCase();
      expect(css, cssVar).toContain(`${cssVar}: ${value};`);
    }
  });

  // Body text must meet WCAG AAA (7:1). Non-text UI and large labels must meet AA (4.5:1 for text).
  const aaaTextPairs: Array<[string, keyof typeof tokens, keyof typeof tokens]> = [
    ["body text on page", "text", "bg"],
    ["body text on card", "text", "surface"],
    ["body text on raised card", "text", "surfaceRaised"],
    ["muted text on page", "textMuted", "bg"],
    ["muted text on card", "textMuted", "surface"],
    ["accent link on page", "accent", "bg"],
    ["ink on accent button", "accentInk", "accent"],
    ["warning text on card", "warn", "surface"],
  ];

  for (const [label, fg, bg] of aaaTextPairs) {
    it(`keeps ${label} at least 7:1`, () => {
      expect(contrastRatio(tokens[fg], tokens[bg])).toBeGreaterThanOrEqual(7);
    });
  }

  it("keeps danger text on the page at least 4.5:1 (AA)", () => {
    expect(contrastRatio(tokens.danger, tokens.bg)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps the focus ring visible against the page (3:1 non-text)", () => {
    expect(contrastRatio(tokens.focus, tokens.bg)).toBeGreaterThanOrEqual(3);
  });
});
