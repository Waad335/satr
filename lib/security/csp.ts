export type CspOptions = {
  nonce: string;
  isDev: boolean;
};

/**
 * Builds the Content-Security-Policy for one response.
 * Scripts are allowed only with the per-request nonce (plus 'strict-dynamic' so Next's own
 * chunks can load). No 'unsafe-inline' for scripts. 'unsafe-eval' appears only in development,
 * which React uses for better debugging stacks.
 */
export function buildCsp({ nonce, isDev }: CspOptions): string {
  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    ...(isDev ? ["'unsafe-eval'"] : []),
  ].join(" ");

  const connectSrc = ["'self'", ...(isDev ? ["ws:", "http://localhost:*"] : [])].join(" ");

  const directives: Record<string, string> = {
    "default-src": "'self'",
    "script-src": scriptSrc,
    "style-src": `'self' 'nonce-${nonce}'`,
    "img-src": "'self' blob: data:",
    "font-src": "'self'",
    "connect-src": connectSrc,
    "object-src": "'none'",
    "base-uri": "'self'",
    "form-action": "'self'",
    "frame-ancestors": "'none'",
  };

  if (!isDev) {
    directives["upgrade-insecure-requests"] = "";
  }

  return Object.entries(directives)
    .map(([name, value]) => (value === "" ? name : `${name} ${value}`))
    .join("; ");
}

/** A fresh, unguessable nonce for each request (base64 of 128 random bits). */
export function createNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
