import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "vimora-development-secret-change-me");
export const SESSION_COOKIE = "vimora_admin";

export async function createSession(payload:{id:string;name:string;role:string}) {
  return new SignJWT(payload).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("8h").sign(secret);
}
export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try { return (await jwtVerify(token, secret)).payload as {id:string;name:string;role:string}; } catch { return null; }
}
