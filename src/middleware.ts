import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "club_nexus_session";
const PUBLIC_PATHS = new Set([
  "/login", "/register",
  "/api/auth/login", "/api/auth/register", "/api/auth/logout", "/api/auth/me",
  "/api/bootstrap", "/api/health", "/club-nexus-logo.svg", "/favicon.ico", "/favicon.svg", "/icon.svg",
]);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    PUBLIC_PATHS.has(pathname) ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) return NextResponse.next();

  const token = request.cookies.get(COOKIE_NAME)?.value;
  const secret = process.env.AUTH_SECRET;
  let authenticated = false;
  let pendingAccount = false;
  let pendingOrganisation = false;

  if (token && secret && secret.length >= 32) {
    try {
      const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
      authenticated = Boolean(payload.sub);
      pendingAccount = payload.status === "PENDING";
      pendingOrganisation = pendingAccount && payload.role === "ORGANISATION_ADMIN";
    } catch {
      authenticated = false;
    }
  }

  if (authenticated) {
    if (pendingOrganisation && pathname !== "/account" && pathname !== "/api/auth/me" && pathname !== "/api/auth/logout") {
      if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Your organisation is awaiting verification." }, { status: 403 });
      return NextResponse.redirect(new URL("/account", request.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Sign in to access this resource." }, { status: 401 });
  }

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", pathname + request.nextUrl.search);
  const response = NextResponse.redirect(loginUrl);
  if (token) response.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
