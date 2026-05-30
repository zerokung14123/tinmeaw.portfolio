import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, PIN_STAGE_COOKIE_NAME } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST() {
  const response = NextResponse.json({ ok: true, next: "/admin/login" });
  response.cookies.delete(AUTH_COOKIE_NAME);
  response.cookies.delete(PIN_STAGE_COOKIE_NAME);
  return response;
}
