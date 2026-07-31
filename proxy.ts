import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Indonesian is the default locale and stays unprefixed (/destinasi);
// English is served under /en (/en/destinasi). Any request that isn't
// already explicitly /en is rewritten internally to /id/... so it resolves
// through the same app/[locale]/... route tree — the rewrite is invisible
// in the browser's address bar.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return;
  }

  return NextResponse.rewrite(new URL(`/id${pathname}`, request.url));
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
