/* Google sign-in without Firebase: the browser gets an ID token from Google, and its signature is checked
 * here against Google's published keys. */
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from "jose";
import { GOOGLE_CERTS_URL, GOOGLE_ISSUERS, GOOGLE_PICTURE_ORIGIN } from "../constants.ts";
import type { User } from "../env.ts";
import { ApiError } from "../lib/http.ts";

const GOOGLE_KEYS = createRemoteJWKSet(new URL(GOOGLE_CERTS_URL));

/** Resolves to the person behind a genuine token. */
export type GoogleVerifier = (idToken: string, clientId: string) => Promise<User>;

const isGooglePicture = (picture: unknown): picture is string =>
  typeof picture === "string" && picture.startsWith(GOOGLE_PICTURE_ORIGIN);

export async function verifyGoogleIdToken(
  idToken: string,
  clientId: string,
  keys: JWTVerifyGetKey = GOOGLE_KEYS,
): Promise<User> {
  // Without an audience the check below would accept tokens made for any other website.
  if (!clientId) throw new Error("GOOGLE_CLIENT_ID is not configured");
  try {
    const { payload } = await jwtVerify(idToken, keys, { issuer: GOOGLE_ISSUERS, audience: clientId });
    const { sub, email, email_verified: verified, name, picture } = payload;
    if (sub && typeof email === "string" && verified === true) {
      return {
        id: sub,
        email: email.toLowerCase(),
        name: typeof name === "string" ? name : "",
        picture: isGooglePicture(picture) ? picture : null,
      };
    }
  } catch {
    // Falls through to the same answer as an unverified account.
  }
  throw new ApiError("unauthorized");
}
