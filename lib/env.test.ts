import { describe, expect, it } from "vitest";
import { parsePublicEnv } from "./env";
import { parseServerEnv } from "./env.server";

describe("parsePublicEnv", () => {
  it("uses a local default site URL when none is provided", () => {
    expect(parsePublicEnv({}).NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });

  it("accepts a valid absolute URL", () => {
    expect(parsePublicEnv({ NEXT_PUBLIC_SITE_URL: "https://satr.example" }).NEXT_PUBLIC_SITE_URL).toBe(
      "https://satr.example",
    );
  });

  it("fails fast on an invalid URL", () => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_SITE_URL: "not a url" })).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });
});

describe("parseServerEnv", () => {
  it("keeps AI disabled unless explicitly enabled", () => {
    expect(parseServerEnv({}).SATR_AI_ENABLED).toBe(false);
    expect(parseServerEnv({ SATR_AI_ENABLED: "true" }).SATR_AI_ENABLED).toBe(true);
  });

  it("rejects anything other than true or false", () => {
    expect(() => parseServerEnv({ SATR_AI_ENABLED: "yes" })).toThrow(/SATR_AI_ENABLED/);
    expect(() => parseServerEnv({ SATR_AI_ENABLED: "1" })).toThrow(/SATR_AI_ENABLED/);
  });
});
