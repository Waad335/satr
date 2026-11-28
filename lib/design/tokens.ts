/**
 * Single source of truth for SATR colors. app/globals.css mirrors these values;
 * lib/design/tokens.test.ts fails if the two drift apart or if any text pair loses contrast.
 */
export const tokens = {
  bg: "#101827", // Midnight Navy
  surface: "#1C2C43", // Deep Blue
  surfaceRaised: "#243652",
  border: "#3A5073",
  text: "#F4F7FB",
  textMuted: "#C3CCDB",
  accent: "#40D9CB", // Cyber Mint
  accentInk: "#07201E", // text on accent
  warn: "#FFB454", // Alert Orange
  danger: "#FF8A80", // reserved for "High Risk" in later milestones
  focus: "#40D9CB",
} as const;

export type TokenName = keyof typeof tokens;
