import { Hono } from "hono";
import { DEV_USER_PREFIX } from "../constants.ts";
import type { AppEnv, Bindings, User } from "../env.ts";
import { ApiError, readJson } from "../lib/http.ts";
import type { GoogleVerifier } from "./google.ts";
import { issueSession } from "./session.ts";
import { isOwner, saveUser } from "./users.ts";

async function signIn(env: Bindings, person: User) {
  const user = await saveUser(env.DB, person, Date.now());
  return {
    token: await issueSession(env, user.id),
    user: { name: user.name, picture: user.picture, isOwner: isOwner(env, user) },
  };
}

export function authRoutes(verifyGoogle: GoogleVerifier): Hono<AppEnv> {
  const routes = new Hono<AppEnv>();

  routes.post("/auth/google", async (c) => {
    const { idToken } = await readJson(c);
    if (typeof idToken !== "string" || !idToken) throw new ApiError("invalid");
    return c.json(await signIn(c.env, await verifyGoogle(idToken, c.env.GOOGLE_CLIENT_ID)));
  });

  /** Local development only: signs in without Google. It does not exist unless ALLOW_DEV_AUTH is "1". */
  routes.post("/auth/dev", async (c) => {
    if (c.env.ALLOW_DEV_AUTH !== "1") throw new ApiError("not_found");
    const { email, name } = await readJson(c);
    if (typeof email !== "string" || typeof name !== "string") throw new ApiError("invalid");
    return c.json(await signIn(c.env, { id: `${DEV_USER_PREFIX}${email}`, email, name, picture: null }));
  });

  return routes;
}
