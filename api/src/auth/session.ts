/* A session is a signed token sent as a Bearer header. No cookies, nothing stored on the server. */
import { jwtVerify, SignJWT } from "jose";
import { DAY_MS, SESSION_DAYS } from "../constants.ts";
import type { Bindings } from "../env.ts";
import { secretKey } from "../lib/secret.ts";

const ALGORITHM = "HS256";

export function issueSession(env: Bindings, userId: string, nowMs: number = Date.now()): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: ALGORITHM })
    .setSubject(userId)
    .setIssuedAt(Math.floor(nowMs / 1000))
    .setExpirationTime(Math.floor((nowMs + SESSION_DAYS * DAY_MS) / 1000))
    .sign(secretKey(env));
}

/** The user id inside a valid, unexpired token, or null for anything else. */
export async function readSession(env: Bindings, token: string): Promise<string | null> {
  const key = secretKey(env);
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: [ALGORITHM] });
    return payload.sub ?? null;
  } catch {
    return null;
  }
}
