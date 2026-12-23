import { MIN_SECRET_BYTES } from "../constants.ts";
import type { Bindings } from "../env.ts";

/** The server's own key. A missing or short one is a setup problem, so it fails loudly instead of signing weakly. */
export function secretKey(env: Bindings): Uint8Array<ArrayBuffer> {
  const bytes = new TextEncoder().encode(env.SESSION_SECRET ?? "");
  if (bytes.length < MIN_SECRET_BYTES) throw new Error("SESSION_SECRET is not configured");
  return bytes;
}

/** A keyed hash: the same text always gives the same value, and the value cannot be turned back into the text. */
export async function keyedHash(env: Bindings, text: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", secretKey(env), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
