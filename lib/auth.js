import { jwtVerify, SignJWT } from "jose";

export const AUTH_COOKIE_NAME = "tm_admin_session";
export const PIN_STAGE_COOKIE_NAME = "tm_admin_pin_stage";

export const MASTER_USERNAME = "admin";
export const MASTER_PASSWORD = "admin";

const DEFAULT_DEV_SECRET = "dev-only-change-this-tinmeawfoto-secret";

function getJwtSecret() {
  const secret = process.env.AUTH_JWT_SECRET || DEFAULT_DEV_SECRET;
  return new TextEncoder().encode(secret);
}

export async function createJwt(payload, expiresIn = "8h") {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(getJwtSecret());
}

export async function verifyJwt(token) {
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return payload;
  } catch {
    return null;
  }
}

export function authCookieOptions(maxAge) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge
  };
}
