import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "neodent_session";
const MAX_AGE = 60 * 60 * 24 * 7;

function secret() {
  return process.env.AUTH_SECRET || "development-only-change-me";
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function isAdminCredentials(username: string, password: string) {
  return safeEqual(username, process.env.ADMIN_USERNAME || "admin") &&
    safeEqual(password, process.env.ADMIN_PASSWORD || "change-this-password");
}

export function createSession() {
  const value = `admin.${Date.now()}`;
  cookies().set(COOKIE_NAME, `${value}.${sign(value)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE
  });
}

export function destroySession() {
  cookies().set(COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export function isAdmin() {
  const raw = cookies().get(COOKIE_NAME)?.value;
  if (!raw) return false;
  const parts = raw.split(".");
  if (parts.length !== 3 || parts[0] !== "admin") return false;
  const value = `${parts[0]}.${parts[1]}`;
  const timestamp = Number(parts[1]);
  return Number.isFinite(timestamp) &&
    Date.now() - timestamp < MAX_AGE * 1000 &&
    safeEqual(parts[2], sign(value));
}

export function requireAdmin() {
  if (!isAdmin()) throw new Error("UNAUTHORIZED");
}
