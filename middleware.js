import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  PIN_STAGE_COOKIE_NAME,
  verifyJwt
} from "./lib/auth";

function redirectTo(request, pathname) {
  return NextResponse.redirect(new URL(pathname, request.url));
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const sessionToken = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const pinStageToken = request.cookies.get(PIN_STAGE_COOKIE_NAME)?.value;

  const session = await verifyJwt(sessionToken);
  const isAuthenticated = session?.role === "admin";

  if (pathname === "/admin/login") {
    return isAuthenticated
      ? redirectTo(request, "/admin/dashboard")
      : NextResponse.next();
  }

  if (pathname === "/admin/pin") {
    if (isAuthenticated) {
      return redirectTo(request, "/admin/dashboard");
    }

    const pinStage = await verifyJwt(pinStageToken);
    return pinStage?.stage === "pin"
      ? NextResponse.next()
      : redirectTo(request, "/admin/login");
  }

  if (!isAuthenticated) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};
