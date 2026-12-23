import { Hono, type Context } from "hono";
import { requireOwner } from "../auth/guards.ts";
import { MAX_NOTES_PER_PAGE } from "../constants.ts";
import type { AppEnv } from "../env.ts";
import { ApiError, readJson } from "../lib/http.ts";
import { readLimit } from "../lib/paging.ts";
import { keyedHash } from "../lib/secret.ts";
import { addNote, findStatus, listNotes, pinNote, removeNote } from "./store.ts";
import type { NoteStatus } from "./types.ts";
import { readDraft } from "./validate.ts";

const pageOf = (c: Context<AppEnv>, status: NoteStatus) =>
  listNotes(c.env.DB, status, readLimit(c.req.query("limit"), MAX_NOTES_PER_PAGE), c.req.query("before"));

export const noteRoutes = new Hono<AppEnv>();

noteRoutes.get("/notes", async (c) => c.json(await pageOf(c, "pinned")));

noteRoutes.post("/notes", async (c) => {
  const draft = readDraft(await readJson(c));
  const sender = await keyedHash(c.env, c.req.header("cf-connecting-ip") ?? "unknown");
  const note = await addNote(c.env.DB, draft, sender, Date.now());
  if (!note) throw new ApiError("too_many");
  return c.json({ note }, 201);
});

noteRoutes.get("/notes/waiting", requireOwner, async (c) => c.json(await pageOf(c, "waiting")));

/** Lets the person who left a note see whether it is on the wall yet. Only they know its id until then. */
noteRoutes.get("/notes/:id/status", async (c) => {
  const status = await findStatus(c.env.DB, c.req.param("id"));
  if (!status) throw new ApiError("not_found");
  return c.json({ status });
});

noteRoutes.post("/notes/:id/pin", requireOwner, async (c) => {
  if (!(await pinNote(c.env.DB, c.req.param("id")))) throw new ApiError("not_found");
  return c.json({ ok: true });
});

noteRoutes.delete("/notes/:id", requireOwner, async (c) => {
  if (!(await removeNote(c.env.DB, c.req.param("id")))) throw new ApiError("not_found");
  return c.json({ ok: true });
});
