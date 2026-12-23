import { DAY_MS, MAX_POSTS_PER_DAY, MAX_POSTS_UNPAGED, MAX_WAITING_POSTS } from "../constants.ts";
import { readCursor, writeCursor } from "../lib/paging.ts";
import { EXCERPT_SOURCE_LENGTH, excerptOf } from "./excerpt.ts";
import type { Post, PostDraft, PostKind, PostPage, PostStatus } from "./types.ts";

interface PostRow extends PostDraft {
  id: string;
  status: PostStatus;
  revision: number;
  created_at: number;
  live_at: number | null;
  likes: number;
  liked: number;
  mine: number;
  author_name: string;
  author_picture: string | null;
}

const ID_LENGTH = 12;

const toPost = ({ created_at, live_at, liked, mine, author_name, author_picture, ...row }: PostRow): Post => ({
  ...row,
  createdAt: created_at,
  liveAt: live_at,
  liked: liked === 1,
  mine: mine === 1,
  author: { name: author_name, picture: author_picture },
});

const toListedPost = (row: PostRow): Post => ({
  ...toPost(row),
  body: row.kind === "article" ? excerptOf(row.body) : row.body,
});

/** Every read starts like this. ?1 is always the id of the person asking, or null. */
const select = (body: string): string => `
  SELECT p.id, p.kind, p.title, ${body} AS body, p.cover, p.words, p.status, p.revision, p.created_at, p.live_at,
    u.name AS author_name, u.picture AS author_picture,
    (SELECT COUNT(*) FROM likes WHERE post_id = p.id) AS likes,
    EXISTS (SELECT 1 FROM likes WHERE post_id = p.id AND user_id = ?1) AS liked,
    p.author_id IS ?1 AS mine
  FROM posts p JOIN users u ON u.id = p.author_id`;

const SELECT_LISTED = select(`substr(p.body, 1, ${EXCERPT_SOURCE_LENGTH})`);
const SELECT_WHOLE = select("p.body");

interface LivePageOptions {
  viewerId: string | null;
  kind: PostKind | null;
  limit: number;
  before: string | undefined;
}

export async function listLivePosts(db: D1Database, options: LivePageOptions): Promise<PostPage> {
  const { viewerId, kind, limit, before } = options;
  const cursor = readCursor(before);
  const { results } = await db
    .prepare(
      `${SELECT_LISTED}
       WHERE p.status = 'live' AND (?2 IS NULL OR p.kind = ?2) AND (?3 IS NULL OR (p.live_at, p.id) < (?3, ?4))
       ORDER BY p.live_at DESC, p.id DESC LIMIT ?5`,
    )
    .bind(viewerId, kind, cursor.time, cursor.id, limit + 1)
    .all<PostRow>();
  const posts = results.slice(0, limit).map(toListedPost);
  const last = posts.at(-1);
  return { posts, next: results.length > limit && last ? writeCursor(last.liveAt ?? 0, last.id) : null };
}

/** Everything one person wrote, whatever its status. */
export async function listOwnPosts(db: D1Database, userId: string): Promise<Post[]> {
  const { results } = await db
    .prepare(`${SELECT_LISTED} WHERE p.author_id = ?1 ORDER BY p.created_at DESC, p.id DESC LIMIT ?2`)
    .bind(userId, MAX_POSTS_UNPAGED)
    .all<PostRow>();
  return results.map(toListedPost);
}

/** Posts to review, whole, with the one that has waited longest first. */
export async function listWaitingPosts(db: D1Database, viewerId: string): Promise<Post[]> {
  const { results } = await db
    .prepare(`${SELECT_WHOLE} WHERE p.status = 'waiting' ORDER BY p.created_at, p.id LIMIT ?2`)
    .bind(viewerId, MAX_POSTS_UNPAGED)
    .all<PostRow>();
  return results.map(toPost);
}

export async function findPost(db: D1Database, id: string, viewerId: string | null): Promise<Post | null> {
  const row = await db.prepare(`${SELECT_WHOLE} WHERE p.id = ?2`).bind(viewerId, id).first<PostRow>();
  return row ? toPost(row) : null;
}

const newId = (): string => crypto.randomUUID().replaceAll("-", "").slice(0, ID_LENGTH);

interface WriteOptions {
  authorId: string;
  /** The owner's own writing goes live at once and has no daily limit. */
  goesLive: boolean;
  nowMs: number;
}

/** Saves a new post and returns its id. Null when this person, or the whole queue, has reached its limit. */
export async function addPost(db: D1Database, draft: PostDraft, options: WriteOptions): Promise<string | null> {
  const { authorId, goesLive, nowMs } = options;
  // The limits are part of the insert itself, so requests sent at the same moment cannot slip past them.
  const row = await db
    .prepare(
      `INSERT INTO posts (id, author_id, kind, title, body, cover, words, status, created_at, live_at)
       SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10
       WHERE ?8 = 'live' OR (
         (SELECT COUNT(*) FROM posts WHERE author_id = ?2 AND created_at > ?11) < ?12
         AND (SELECT COUNT(*) FROM posts WHERE status = 'waiting') < ?13)
       RETURNING id`,
    )
    .bind(
      newId(),
      authorId,
      draft.kind,
      draft.title,
      draft.body,
      draft.cover,
      draft.words,
      goesLive ? "live" : "waiting",
      nowMs,
      goesLive ? nowMs : null,
      nowMs - DAY_MS,
      MAX_POSTS_PER_DAY,
      MAX_WAITING_POSTS,
    )
    .first<{ id: string }>();
  return row?.id ?? null;
}

/** Rewrites one's own post, which sends it back for review. False when it isn't theirs. */
export async function editPost(db: D1Database, id: string, draft: PostDraft, options: WriteOptions): Promise<boolean> {
  const { authorId, goesLive, nowMs } = options;
  const row = await db
    .prepare(
      `UPDATE posts SET kind = ?3, title = ?4, body = ?5, cover = ?6, words = ?7, status = ?8, revision = revision + 1,
         live_at = CASE WHEN ?8 = 'live' THEN COALESCE(live_at, ?9) ELSE live_at END
       WHERE id = ?1 AND author_id = ?2 RETURNING id`,
    )
    .bind(
      id,
      authorId,
      draft.kind,
      draft.title,
      draft.body,
      draft.cover,
      draft.words,
      goesLive ? "live" : "waiting",
      nowMs,
    )
    .first();
  return row !== null;
}

/** The owner's decision on the text they read. False when the post is gone or was edited since. */
export async function reviewPost(
  db: D1Database,
  id: string,
  revision: number,
  status: "live" | "declined",
  nowMs: number,
): Promise<boolean> {
  const row = await db
    .prepare(
      `UPDATE posts SET status = ?3, live_at = CASE WHEN ?3 = 'live' THEN COALESCE(live_at, ?4) ELSE live_at END
       WHERE id = ?1 AND revision = ?2 RETURNING id`,
    )
    .bind(id, revision, status, nowMs)
    .first();
  return row !== null;
}

/** Removes a post and its likes. Its author may do that, and so may the owner. False when nothing was removed. */
export async function removePost(db: D1Database, id: string, userId: string, asOwner: boolean): Promise<boolean> {
  const row = await db
    .prepare("DELETE FROM posts WHERE id = ?1 AND (author_id = ?2 OR ?3 = 1) RETURNING id")
    .bind(id, userId, asOwner ? 1 : 0)
    .first();
  return row !== null;
}

/** Likes a live post, or takes the like back. Doing either twice changes nothing. */
export async function setLike(db: D1Database, id: string, userId: string, liked: boolean): Promise<void> {
  const sql = liked
    ? "INSERT OR IGNORE INTO likes (post_id, user_id) SELECT id, ?2 FROM posts WHERE id = ?1 AND status = 'live'"
    : "DELETE FROM likes WHERE post_id = ?1 AND user_id = ?2";
  await db.prepare(sql).bind(id, userId).run();
}
