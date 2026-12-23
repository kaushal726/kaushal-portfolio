import { DAY_MS, MAX_NOTES_PER_DAY, MAX_WAITING_NOTES } from "../constants.ts";
import { readCursor, writeCursor } from "../lib/paging.ts";
import type { Note, NoteDraft, NotePage, NoteStatus } from "./types.ts";

interface NoteRow extends Omit<Note, "strokes" | "createdAt"> {
  strokes: string;
  created_at: number;
}

const COLUMNS = "id, name, message, strokes, ink, paper, created_at";

const toNote = ({ created_at, strokes, ...row }: NoteRow): Note => ({
  ...row,
  strokes: JSON.parse(strokes) as number[][],
  createdAt: created_at,
});

/** Notes with this status, newest first. An unreadable `before` starts from the newest again. */
export async function listNotes(
  db: D1Database,
  status: NoteStatus,
  limit: number,
  before: string | undefined,
): Promise<NotePage> {
  const cursor = readCursor(before);
  const { results } = await db
    .prepare(
      `SELECT ${COLUMNS} FROM notes
       WHERE status = ?1 AND (?2 IS NULL OR (created_at, id) < (?2, ?3))
       ORDER BY created_at DESC, id DESC LIMIT ?4`,
    )
    .bind(status, cursor.time, cursor.id, limit + 1)
    .all<NoteRow>();
  const notes = results.slice(0, limit).map(toNote);
  const last = notes.at(-1);
  return { notes, next: results.length > limit && last ? writeCursor(last.createdAt, last.id) : null };
}

/** Saves a note for review. Null when this sender, or the whole queue, has reached its limit. */
export async function addNote(db: D1Database, draft: NoteDraft, sender: string, nowMs: number): Promise<Note | null> {
  const yesterday = nowMs - DAY_MS;
  // The limits are part of the insert itself, so requests sent at the same moment cannot slip past them.
  const [, added] = await db.batch<NoteRow>([
    db.prepare("UPDATE notes SET sender = NULL WHERE sender IS NOT NULL AND created_at <= ?1").bind(yesterday),
    db
      .prepare(
        `INSERT INTO notes (id, name, message, strokes, ink, paper, status, sender, created_at)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, 'waiting', ?7, ?8
         WHERE (SELECT COUNT(*) FROM notes WHERE sender = ?7) < ?9
           AND (SELECT COUNT(*) FROM notes WHERE status = 'waiting') < ?10
         RETURNING ${COLUMNS}`,
      )
      .bind(
        crypto.randomUUID(),
        draft.name,
        draft.message,
        JSON.stringify(draft.strokes),
        draft.ink,
        draft.paper,
        sender,
        nowMs,
        MAX_NOTES_PER_DAY,
        MAX_WAITING_NOTES,
      ),
  ]);
  const row = added.results[0];
  return row ? toNote(row) : null;
}

export async function findStatus(db: D1Database, id: string): Promise<NoteStatus | null> {
  const row = await db.prepare("SELECT status FROM notes WHERE id = ?1").bind(id).first<{ status: NoteStatus }>();
  return row?.status ?? null;
}

/** False when there is no such note. */
export async function pinNote(db: D1Database, id: string): Promise<boolean> {
  return (await db.prepare("UPDATE notes SET status = 'pinned' WHERE id = ?1 RETURNING id").bind(id).first()) !== null;
}

/** False when there is no such note. */
export async function removeNote(db: D1Database, id: string): Promise<boolean> {
  return (await db.prepare("DELETE FROM notes WHERE id = ?1 RETURNING id").bind(id).first()) !== null;
}
