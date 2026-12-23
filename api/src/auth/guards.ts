import type { Context } from "hono";
import { createMiddleware } from "hono/factory";
import type { AppEnv, User } from "../env.ts";
import { ApiError } from "../lib/http.ts";
import { readSession } from "./session.ts";
import { findUser, isOwner } from "./users.ts";

const BEARER = /^Bearer\s+(\S+)$/i;

/** Finds out who is asking. A missing or bad token simply means nobody; the guards below refuse where it matters. */
export const readUser = createMiddleware<AppEnv>(async (c, next) => {
  const token = BEARER.exec(c.req.header("authorization") ?? "")?.[1];
  const userId = token ? await readSession(c.env, token) : null;
  c.set("user", userId ? await findUser(c.env.DB, userId) : null);
  await next();
});

/** The signed-in person, or a refusal. */
export function currentUser(c: Context<AppEnv>): User {
  const user = c.get("user");
  if (!user) throw new ApiError("unauthorized");
  return user;
}

export const requireOwner = createMiddleware<AppEnv>(async (c, next) => {
  if (!isOwner(c.env, currentUser(c))) throw new ApiError("unauthorized");
  await next();
});
