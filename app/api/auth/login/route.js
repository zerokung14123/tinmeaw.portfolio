import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  MASTER_PASSWORD,
  MASTER_USERNAME,
  PIN_STAGE_COOKIE_NAME,
  authCookieOptions,
  createJwt
} from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const username = String(body?.username || "").trim();
  const password = String(body?.password || "");

  if (username !== MASTER_USERNAME || password !== MASTER_PASSWORD) {
    return NextResponse.json(
      { ok: false, message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" },
      { status: 401 }
    );
  }

  const pinStageToken = await createJwt(
    {
      sub: "admin",
      stage: "pin"
    },
    "10m"
  );

  const response = NextResponse.json({
    ok: true,
    next: "/admin/pin"
  });

  response.cookies.set(
    PIN_STAGE_COOKIE_NAME,
    pinStageToken,
    authCookieOptions(10 * 60)
  );
  response.cookies.delete(AUTH_COOKIE_NAME);

  return response;
}
