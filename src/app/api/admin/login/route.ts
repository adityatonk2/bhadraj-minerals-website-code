import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminConfigured, createSession, safeEqual, sessionMaxAge } from "@/lib/auth";

export const dynamic = "force-dynamic";
const attempts = new Map<string, number[]>();

export async function POST(req: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: "Admin is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET (16+ chars)." }, { status: 503 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 6) return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });

  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  if (!password || !safeEqual(password, process.env.ADMIN_PASSWORD!)) {
    attempts.set(ip, [...recent, now]);
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, await createSession(), {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: sessionMaxAge,
  });
  return res;
}
