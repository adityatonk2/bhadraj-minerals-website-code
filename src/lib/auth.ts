// Edge + Node compatible (Web Crypto) signed-cookie session.
export const ADMIN_COOKIE = "bm_admin";
const SESSION_MS = 1000 * 60 * 60 * 8;
const enc = new TextEncoder();

async function sign(payload: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && (process.env.ADMIN_SESSION_SECRET ?? "").length >= 16);

export async function createSession() {
  const exp = String(Date.now() + SESSION_MS);
  return `${exp}.${await sign(exp, process.env.ADMIN_SESSION_SECRET ?? "")}`;
}

export async function verifySession(token?: string | null) {
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  if (!token || secret.length < 16) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await sign(exp, secret));
}

export const sessionMaxAge = SESSION_MS / 1000;
