import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  PIN_STAGE_COOKIE_NAME,
  authCookieOptions,
  createJwt,
  verifyJwt
} from "@/lib/auth";

export const runtime = "nodejs";

const DEFAULT_BOOTSTRAP_PIN = "1234";

export async function POST(request) {
  const pinStageToken = request.cookies.get(PIN_STAGE_COOKIE_NAME)?.value;
  const pinStage = await verifyJwt(pinStageToken);

  if (pinStage?.stage !== "pin") {
    return NextResponse.json(
      { ok: false, message: "กรุณาเข้าสู่ระบบอีกครั้ง" },
      { status: 401 }
    );
  }

  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const submittedPin = String(body?.pin || "");
  const expectedPin = process.env.ADMIN_PIN || DEFAULT_BOOTSTRAP_PIN;

  if (submittedPin !== expectedPin) {
    return NextResponse.json(
      { ok: false, message: "PIN ไม่ถูกต้อง" },
      { status: 401 }
    );
  }

  const sessionToken = await createJwt(
    {
      sub: "admin",
      role: "admin"
    },
    "8h"
  );

  const response = NextResponse.json({
    ok: true,
    next: "/admin/dashboard"
  });

  response.cookies.set(
    AUTH_COOKIE_NAME,
    sessionToken,
    authCookieOptions(8 * 60 * 60)
  );
  response.cookies.delete(PIN_STAGE_COOKIE_NAME);

  return response;
}
