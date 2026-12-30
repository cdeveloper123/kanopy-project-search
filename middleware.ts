import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  const isPublic =
    nextUrl.pathname === "/" ||
    nextUrl.pathname.startsWith("/signin");

  if (isPublic) return NextResponse.next();

  if (!isLoggedIn) {
    const url = new URL("/signin", nextUrl);
    url.searchParams.set("callbackUrl", nextUrl.pathname + nextUrl.search);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
});

// Only run middleware on page routes. API routes enforce their own auth so
// unauthenticated callers get a proper 403 JSON response instead of a redirect.
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.svg$).*)",
  ],
};
