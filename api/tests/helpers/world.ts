import { createApp } from "../../src/app.ts";
import type { GoogleVerifier } from "../../src/auth/google.ts";
import type { Bindings } from "../../src/env.ts";
import type { Note, NotePage } from "../../src/notes/types.ts";
import type { Post, PostPage } from "../../src/posts/types.ts";
import { SqliteD1 } from "./sqliteD1.ts";

export const OWNER = "owner@example.com";
export const SITE = "https://site.example";

export const draft = (part: Record<string, unknown> = {}) => ({
  name: "Asha",
  message: "Hello",
  strokes: [[10, 10, 20, 20]],
  ink: "black",
  paper: "yellow",
  ...part,
});

export const words = (count: number): string => Array.from({ length: count }, (_, index) => `word${index}`).join(" ");

export const article = (part: Record<string, unknown> = {}) => ({
  kind: "article",
  title: "A title",
  body: words(60),
  cover: "bill",
  ...part,
});

interface Call {
  method?: string;
  token?: string;
  body?: unknown;
  ip?: string;
  origin?: string;
}

export function makeWorld({ devAuth = true, verifyGoogle }: { devAuth?: boolean; verifyGoogle?: GoogleVerifier } = {}) {
  const db = new SqliteD1();
  const env = {
    DB: db as unknown as D1Database,
    GOOGLE_CLIENT_ID: "test-client-id",
    ALLOWED_ORIGINS: `${SITE}, http://localhost:3100`,
    SESSION_SECRET: "test-secret-test-secret-test-secret-0123",
    OWNER_EMAILS: `${OWNER}, second@example.com`,
    ALLOW_DEV_AUTH: devAuth ? "1" : undefined,
  } satisfies Bindings;
  const app = createApp(verifyGoogle);

  const call = (path: string, { method = "GET", token, body, ip = "1.1.1.1", origin }: Call = {}): Promise<Response> =>
    Promise.resolve(
      app.request(
        path,
        {
          method,
          headers: {
            "CF-Connecting-IP": ip,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(origin ? { Origin: origin } : {}),
          },
          body: typeof body === "string" ? body : body === undefined ? undefined : JSON.stringify(body),
        },
        env,
      ),
    );

  const leave = async (part: Record<string, unknown> = {}, ip?: string): Promise<Note> => {
    const response = await call("/notes", { method: "POST", body: draft(part), ip });
    if (response.status !== 201) throw new Error(`leaving a note answered ${response.status}`);
    return ((await response.json()) as { note: Note }).note;
  };

  const signIn = async (email = OWNER): Promise<string> => {
    const response = await call("/auth/dev", { method: "POST", body: { email, name: email.split("@")[0] } });
    return ((await response.json()) as { token: string }).token;
  };

  const wall = async (query = ""): Promise<NotePage> => (await call(`/notes${query}`)).json() as Promise<NotePage>;

  const publish = async (token: string, part: Record<string, unknown> = {}): Promise<Post> => {
    const response = await call("/posts", { method: "POST", token, body: article(part) });
    if (response.status !== 201) throw new Error(`writing a post answered ${response.status}`);
    return ((await response.json()) as { post: Post }).post;
  };

  const feed = async (query = "", token?: string): Promise<PostPage> =>
    (await call(`/posts${query}`, { token })).json() as Promise<PostPage>;

  return { db, env, call, leave, signIn, wall, publish, feed };
}
