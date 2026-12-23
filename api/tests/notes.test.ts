import { describe, expect, it } from "vitest";
import { DAY_MS, MAX_NOTES_PER_DAY, MAX_POINTS, MAX_STROKES, MAX_WAITING_NOTES } from "../src/constants.ts";
import { draft, makeWorld } from "./helpers/world.ts";

describe("leaving a note", () => {
  it("keeps a new note off the wall until the owner pins it", async () => {
    const world = makeWorld();
    const note = await world.leave({ message: "  Nice   work \n" });
    expect(note).toMatchObject({ name: "Asha", message: "Nice work", strokes: [[10, 10, 20, 20]] });
    expect((await world.wall()).notes).toEqual([]);
    expect(await (await world.call(`/notes/${note.id}/status`)).json()).toEqual({ status: "waiting" });

    const token = await world.signIn();
    expect((await world.call(`/notes/${note.id}/pin`, { method: "POST", token })).status).toBe(200);
    expect((await world.wall()).notes).toEqual([note]);
    expect(await (await world.call(`/notes/${note.id}/status`)).json()).toEqual({ status: "pinned" });
  });

  it("never sends the sender's hash or address to anyone", async () => {
    const world = makeWorld();
    const note = await world.leave({}, "203.0.113.9");
    const token = await world.signIn();
    const waiting = await (await world.call("/notes/waiting", { token })).text();
    const { sender } = world.db.raw.prepare("SELECT sender FROM notes").get() as { sender: string };
    expect(sender).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(note) + waiting).not.toContain(sender);
    expect(JSON.stringify(world.db.raw.prepare("SELECT * FROM notes").all())).not.toContain("203.0.113.9");
  });

  it.each([
    ["no name", { name: "  " }],
    ["a long name", { name: "a".repeat(25) }],
    ["a long message", { message: "a".repeat(91) }],
    ["nothing drawn or written", { message: " ", strokes: [] }],
    ["an unknown ink", { ink: "url(javascript:alert(1))" }],
    ["an unknown paper", { paper: "constructor" }],
    ["a stroke that is text", { strokes: ["M0 0"] }],
    ["an empty stroke", { strokes: [[]] }],
    ["half a point", { strokes: [[1, 2, 3]] }],
    ["a point off the paper", { strokes: [[441, 10]] }],
    ["a negative point", { strokes: [[-1, 10]] }],
    ["a fraction", { strokes: [[1.5, 10]] }],
    ["text inside a stroke", { strokes: [["1", 10]] }],
    ["too many strokes", { strokes: Array.from({ length: MAX_STROKES + 1 }, () => [1, 1]) }],
    ["too many points", { strokes: [Array.from({ length: (MAX_POINTS + 1) * 2 }, () => 1)] }],
    ["a missing part", { name: undefined }],
  ])("refuses %s", async (_, part) => {
    const world = makeWorld();
    const response = await world.call("/notes", { method: "POST", body: draft(part) });
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "invalid" });
    expect(world.db.raw.prepare("SELECT * FROM notes").all()).toEqual([]);
  });

  it.each(["", "nope", "[]", "null", JSON.stringify("a".repeat(50_000))])("refuses a body that isn't a note", async (body) => {
    expect((await makeWorld().call("/notes", { method: "POST", body })).status).toBe(400);
  });

  it("accepts the largest drawing the site allows, and only a drawing or only a line", async () => {
    const world = makeWorld();
    const points = Array.from({ length: MAX_POINTS * 2 }, (_, index) => (index % 2 ? 220 : 440));
    expect((await world.leave({ strokes: [points] })).strokes).toEqual([points]);
    expect((await world.leave({ message: "" })).message).toBe("");
    expect((await world.leave({ strokes: [] })).strokes).toEqual([]);
  });

  it("removes invisible characters that could rearrange the text around them", async () => {
    const note = await makeWorld().leave({ name: "A\u202Esha\u200B", message: "Hi\u0007 there" });
    expect(note).toMatchObject({ name: "Asha", message: "Hi there" });
  });
});

describe("limits", () => {
  it("allows a few notes a day from one address, even when they arrive together", async () => {
    const world = makeWorld();
    const send = (ip: string) => world.call("/notes", { method: "POST", body: draft(), ip });
    const statuses = (await Promise.all(Array.from({ length: 9 }, () => send("1.1.1.1")))).map(({ status }) => status);
    expect(statuses.filter((status) => status === 201)).toHaveLength(MAX_NOTES_PER_DAY);
    expect(statuses.filter((status) => status === 429)).toHaveLength(9 - MAX_NOTES_PER_DAY);
    expect((await send("2.2.2.2")).status).toBe(201);
  });

  it("forgets the sender after a day and lets them write again", async () => {
    const world = makeWorld();
    for (let count = 0; count < MAX_NOTES_PER_DAY; count += 1) await world.leave();
    world.db.raw.prepare("UPDATE notes SET created_at = created_at - ?").run(DAY_MS);
    await world.leave();
    expect(world.db.raw.prepare("SELECT COUNT(*) AS count FROM notes WHERE sender IS NOT NULL").get()).toEqual({ count: 1 });
  });

  it("stops taking notes when too many are waiting", async () => {
    const world = makeWorld();
    const insert = world.db.raw.prepare("INSERT INTO notes VALUES (?, 'A', 'a', '[]', 'black', 'yellow', 'waiting', NULL, 1)");
    for (let count = 0; count < MAX_WAITING_NOTES; count += 1) insert.run(`note-${count}`);
    expect((await world.call("/notes", { method: "POST", body: draft() })).status).toBe(429);
  });
});

describe("reading the wall", () => {
  it("pages through every note once, newest first, even when times are equal", async () => {
    const world = makeWorld();
    const insert = world.db.raw.prepare("INSERT INTO notes VALUES (?, 'A', 'a', '[]', 'black', 'yellow', 'pinned', NULL, ?)");
    for (let count = 0; count < 23; count += 1) insert.run(`note-${String(count).padStart(2, "0")}`, Math.floor(count / 5));
    const seen: string[] = [];
    let next: string | null = "";
    while (next !== null) {
      const page = await world.wall(`?limit=4&before=${next}`);
      seen.push(...page.notes.map(({ id }) => id));
      next = page.next;
    }
    expect(seen).toEqual([...seen].sort().reverse());
    expect(new Set(seen).size).toBe(23);
  });

  it("ignores a strange limit or position", async () => {
    const world = makeWorld();
    const insert = world.db.raw.prepare("INSERT INTO notes VALUES (?, 'A', 'a', '[]', 'black', 'yellow', 'pinned', NULL, ?)");
    for (let count = 0; count < 30; count += 1) insert.run(`note-${count}`, count);
    for (const query of ["", "?limit=999", "?limit=-1", "?limit=x", "?before=';DROP TABLE notes;--"]) {
      expect((await world.wall(query)).notes).toHaveLength(24);
    }
  });
});
