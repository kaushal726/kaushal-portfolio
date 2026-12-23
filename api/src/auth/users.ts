import { MAX_USER_NAME_LENGTH } from "../constants.ts";
import type { Bindings, User } from "../env.ts";
import { splitList } from "../lib/http.ts";
import { cleanLine } from "../lib/text.ts";

const NAMELESS = "Someone";

/** Adds the person, or refreshes their name and picture. */
export async function saveUser(db: D1Database, user: User, nowMs: number): Promise<User> {
  const name = cleanLine(user.name, Infinity).slice(0, MAX_USER_NAME_LENGTH).trim() || NAMELESS;
  await db
    .prepare(
      `INSERT INTO users (id, email, name, picture, created_at) VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT (id) DO UPDATE SET email = excluded.email, name = excluded.name, picture = excluded.picture`,
    )
    .bind(user.id, user.email, name, user.picture, nowMs)
    .run();
  return { ...user, name };
}

export const findUser = (db: D1Database, id: string): Promise<User | null> =>
  db.prepare("SELECT id, email, name, picture FROM users WHERE id = ?1").bind(id).first<User>();

/** The list is read every time, so removing an account from it locks that account out at once. */
export const isOwner = (env: Bindings, user: User): boolean =>
  splitList(env.OWNER_EMAILS).some((owner) => owner.toLowerCase() === user.email.toLowerCase());
