import { describe, expect, it } from "vitest";
import { buildCsp, createNonce } from "./csp";

function directive(csp: string, name: string): string {
  const found = csp.split(";").map((d) => d.trim()).find((d) => d.startsWith(`${name} `) || d === name);
  if (found === undefined) throw new Error(`missing directive ${name}`);
  return found;
}

describe("buildCsp", () => {
  const nonce = "abc123";

  it("allows scripts only with the per-request nonce and never unsafe-inline", () => {
    const csp = buildCsp({ nonce, isDev: false });
    expect(directive(csp, "script-src")).toContain(`'nonce-${nonce}'`);
    expect(directive(csp, "script-src")).not.toContain("'unsafe-inline'");
    expect(directive(csp, "script-src")).not.toContain("'unsafe-eval'");
  });

  it("blocks framing, plugins, and foreign form targets", () => {
    const csp = buildCsp({ nonce, isDev: false });
    expect(directive(csp, "frame-ancestors")).toBe("frame-ancestors 'none'");
    expect(directive(csp, "object-src")).toBe("object-src 'none'");
    expect(directive(csp, "form-action")).toBe("form-action 'self'");
    expect(directive(csp, "base-uri")).toBe("base-uri 'self'");
  });

  it("upgrades insecure requests in production only", () => {
    expect(buildCsp({ nonce, isDev: false })).toContain("upgrade-insecure-requests");
    expect(buildCsp({ nonce, isDev: true })).not.toContain("upgrade-insecure-requests");
  });

  it("adds eval and websocket access only in development", () => {
    expect(directive(buildCsp({ nonce, isDev: true }), "script-src")).toContain("'unsafe-eval'");
    expect(directive(buildCsp({ nonce, isDev: true }), "connect-src")).toContain("ws:");
    expect(directive(buildCsp({ nonce, isDev: false }), "connect-src")).not.toContain("ws:");
  });

  it("produces a different nonce on every call", () => {
    const seen = new Set(Array.from({ length: 50 }, () => createNonce()));
    expect(seen.size).toBe(50);
    for (const value of seen) expect(value).toMatch(/^[A-Za-z0-9+/]+=*$/);
  });
});
