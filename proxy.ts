import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale } from "@/lib/i18n/config";
import { negotiateLocale } from "@/lib/i18n/negotiate";
import { buildCsp, createNonce } from "@/lib/security/csp";

const isDev = process.env.NODE_ENV === "development";

// Locale-less paths are redirected. Static assets and Next internals are excluded by the matcher.
export function proxy(request: NextRequest) {
  const nonce = createNonce();
  const csp = buildCsp({ nonce, isDev });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;

  if (isLocale(firstSegment)) {
    // Pass the locale to the app (e.g. for not-found pages, which get no route params).
    requestHeaders.set("x-satr-locale", firstSegment);
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set("Content-Security-Policy", csp);
    // Remember the language the user is currently reading. This is not personal data.
    if (cookieLocale !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
        secure: !isDev,
        httpOnly: false,
      });
    }
    return response;
  }

  const locale = negotiateLocale(request.headers.get("accept-language"), cookieLocale);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)"],
};
