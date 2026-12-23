export interface Bindings {
  DB: D1Database;
  GOOGLE_CLIENT_ID: string;
  /** Comma-separated list of origins the site is served from. */
  ALLOWED_ORIGINS: string;
  /** Secret, at least 32 bytes. Never in wrangler.toml. */
  SESSION_SECRET: string;
  /** Secret. Comma-separated Google accounts that may review notes and posts. */
  OWNER_EMAILS: string;
  /** "1" only in .dev.vars, never in wrangler.toml. Turns on POST /auth/dev. */
  ALLOW_DEV_AUTH?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  picture: string | null;
}

export interface AppEnv {
  Bindings: Bindings;
  Variables: { user: User | null };
}
