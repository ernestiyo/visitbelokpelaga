import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Indonesian is the default locale and stays unprefixed (/destinasi);
// English is served under /en (/en/destinasi). Any request that isn't
// already explicitly /en is rewritten internally to /id/... so it resolves
// through the same app/[locale]/... route tree — the rewrite is invisible
// in the browser's address bar.
//
// Requests already prefixed /id/... must also pass through untouched —
// otherwise they'd get double-prefixed to /id/id/... and 404. This isn't
// just defensive: Next's own file-convention routes (opengraph-image.tsx —
// see lib/og.ts) emit their public URL as the real /id/... segment path,
// bypassing lib/i18n.ts's localizedPath() unprefixed-id convention
// entirely, so those URLs must resolve directly or every og:image 404s.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/en" ||
    pathname.startsWith("/en/") ||
    pathname === "/id" ||
    pathname.startsWith("/id/")
  ) {
    return;
  }

  return NextResponse.rewrite(new URL(`/id${pathname}`, request.url));
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
