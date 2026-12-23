import { Hono } from "hono";
import { cors } from "hono/cors";
import { verifyGoogleIdToken, type GoogleVerifier } from "./auth/google.ts";
import { readUser } from "./auth/guards.ts";
import { authRoutes } from "./auth/routes.ts";
import { CORS_MAX_AGE_SECONDS } from "./constants.ts";
import type { AppEnv } from "./env.ts";
import { ApiError, splitList, type ErrorCode } from "./lib/http.ts";
import { noteRoutes } from "./notes/routes.ts";
import { postRoutes } from "./posts/routes.ts";

export function createApp(verifyGoogle: GoogleVerifier = verifyGoogleIdToken): Hono<AppEnv> {
  const app = new Hono<AppEnv>();

  // Bearer tokens only: no cookies, so credentials are never allowed and only listed origins are echoed back.
  app.use(
    "*",
    cors({
      origin: (origin, c) => (splitList(c.env.ALLOWED_ORIGINS).includes(origin) ? origin : null),
      allowHeaders: ["Authorization", "Content-Type"],
      allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      maxAge: CORS_MAX_AGE_SECONDS,
    }),
  );
  app.use("*", async (c, next) => {
    await next();
    c.header("Cache-Control", "no-store");
  });

  app.use("*", readUser);

  app.route("/", authRoutes(verifyGoogle));
  app.route("/", noteRoutes);
  app.route("/", postRoutes);

  app.notFound((c) => c.json({ error: "not_found" satisfies ErrorCode }, 404));
  app.onError((error, c) => {
    if (error instanceof ApiError) return c.json({ error: error.code }, error.status);
    // The error's name only: a message could carry someone's text or a secret.
    console.error("unhandled error", error.name);
    return c.json({ error: "server" satisfies ErrorCode }, 500);
  });

  return app;
}
