import { describe, expect, it } from "vitest";
import { DAY_MS, MAX_ARTICLE_LENGTH, MAX_POSTS_PER_DAY } from "../src/constants.ts";
import { excerptOf } from "../src/posts/excerpt.ts";
import type { Post } from "../src/posts/types.ts";
import { article, makeWorld, words } from "./helpers/world.ts";

const WRITER = "writer@example.com";

describe("publishing", () => {
  it("shows a visitor's article only to them and the owner until the owner publishes it", async () => {
    const world = makeWorld();
    const [writer, reader, owner] = [await world.signIn(WRITER), await world.signIn("reader@example.com"), await world.signIn()];
    const post = await world.publish(writer);
    expect(post).toMatchObject({ status: "waiting", mine: true, words: 60, author: { name: "writer" } });

    const read = async (token?: string) => (await world.call(`/posts/${post.id}`, { token })).status;
    expect([await read(), await read(reader), await read(writer), await read(owner)]).toEqual([404, 404, 200, 200]);
    expect((await world.feed()).posts).toEqual([]);

    const body = { revision: post.revision };
    expect((await world.call(`/posts/${post.id}/publish`, { method: "POST", token: owner, body })).status).toBe(200);
    expect(await read()).toBe(200);
    expect((await world.feed()).posts.map(({ id }) => id)).toEqual([post.id]);
  });

  it("puts the owner's own writing live at once, without a daily limit", async () => {
    const world = makeWorld();
    const owner = await world.signIn();
    for (let count = 0; count < MAX_POSTS_PER_DAY + 2; count += 1) expect((await world.publish(owner)).status).toBe("live");
  });

  it("cannot publish text that changed after the owner read it", async () => {
    const world = makeWorld();
    const [writer, owner] = [await world.signIn(WRITER), await world.signIn()];
    const post = await world.publish(writer);
    await world.call(`/posts/${post.id}`, { method: "PUT", token: writer, body: article({ title: "Something else" }) });
    const publish = (body: unknown) => world.call(`/posts/${post.id}/publish`, { method: "POST", token: owner, body });
    expect((await publish({ revision: post.revision })).status).toBe(409);
    expect((await publish({})).status).toBe(400);
    expect((await world.feed()).posts).toEqual([]);
    expect((await publish({ revision: post.revision + 1 })).status).toBe(200);
  });

  it("takes an edited post down until it is reviewed again, and keeps its first date", async () => {
    const world = makeWorld();
    const [writer, owner] = [await world.signIn(WRITER), await world.signIn()];
    const post = await world.publish(writer);
    const publish = (revision: number) => world.call(`/posts/${post.id}/publish`, { method: "POST", token: owner, body: { revision } });
    await publish(1);
    world.db.raw.exec("UPDATE posts SET live_at = 1000");
    await world.call(`/posts/${post.id}`, { method: "PUT", token: writer, body: article({ title: "Fixed" }) });
    expect((await world.feed()).posts).toEqual([]);
    await publish(2);
    expect((await world.feed()).posts[0]).toMatchObject({ title: "Fixed", liveAt: 1000 });
  });

  it("lets nobody edit or remove someone else's post, except that the owner may remove it", async () => {
    const world = makeWorld();
    const [writer, reader, owner] = [await world.signIn(WRITER), await world.signIn("reader@example.com"), await world.signIn()];
    const post = await world.publish(writer);
    const change = async (method: string, token?: string) =>
      (await world.call(`/posts/${post.id}`, { method, token, body: method === "PUT" ? article() : undefined })).status;
    expect([await change("PUT"), await change("PUT", reader), await change("PUT", owner)]).toEqual([401, 404, 404]);
    expect([await change("DELETE"), await change("DELETE", reader)]).toEqual([401, 404]);
    expect(await change("DELETE", owner)).toBe(200);
    expect(await change("DELETE", writer)).toBe(404);
  });

  it("lists one's own posts with their status, and waiting ones for the owner, whole", async () => {
    const world = makeWorld();
    const [writer, owner] = [await world.signIn(WRITER), await world.signIn()];
    const post = await world.publish(writer, { body: words(400) });
    await world.publish(owner);
    const own = (await (await world.call("/posts/mine", { token: writer })).json()) as { posts: Post[] };
    expect(own.posts.map(({ id, status }) => [id, status])).toEqual([[post.id, "waiting"]]);
    const waiting = (await (await world.call("/posts/waiting", { token: owner })).json()) as { posts: Post[] };
    expect(waiting.posts.map(({ body }) => body)).toEqual([words(400)]);
    expect((await world.call("/posts/mine")).status).toBe(401);
    await world.call(`/posts/${post.id}/decline`, { method: "POST", token: owner, body: { revision: 1 } });
    expect(await (await world.call(`/posts/${post.id}`, { token: writer })).json()).toMatchObject({ post: { status: "declined" } });
  });

  it("never sends anyone's email or id", async () => {
    const world = makeWorld();
    const owner = await world.signIn();
    const post = await world.publish(owner);
    const answers = [await world.call("/posts"), await world.call(`/posts/${post.id}`), await world.call("/posts/mine", { token: owner })];
    for (const answer of answers) expect(await answer.text()).not.toMatch(/example\.com|dev:/);
  });

  it("allows a few posts a day, even when they arrive together", async () => {
    const world = makeWorld();
    const writer = await world.signIn(WRITER);
    const send = () => world.call("/posts", { method: "POST", token: writer, body: article() });
    const statuses = (await Promise.all(Array.from({ length: 8 }, send))).map(({ status }) => status);
    expect(statuses.filter((status) => status === 201)).toHaveLength(MAX_POSTS_PER_DAY);
    expect(statuses.filter((status) => status === 429)).toHaveLength(8 - MAX_POSTS_PER_DAY);
    world.db.raw.prepare("UPDATE posts SET created_at = created_at - ?").run(DAY_MS);
    expect((await send()).status).toBe(201);
  });

  it.each([
    ["no title", { title: " " }],
    ["a long title", { title: "a".repeat(91) }],
    ["a very short article", { body: words(49) }],
    ["a very long article", { body: "a ".repeat(MAX_ARTICLE_LENGTH) }],
    ["an unknown cover", { cover: "toString" }],
    ["an unknown kind", { kind: "ad" }],
    ["an empty post", { kind: "post", body: "\n \n" }],
    ["a long post", { kind: "post", body: "a".repeat(281) }],
    ["a body that is not text", { body: ["a"] }],
  ])("refuses %s", async (_, part) => {
    const world = makeWorld();
    const token = await world.signIn();
    expect((await world.call("/posts", { method: "POST", token, body: article(part) })).status).toBe(400);
    expect((await world.call("/posts", { method: "POST", body: article(part) })).status).toBe(401);
  });

  it("keeps lines and indents but not invisible characters, and fits a long Hindi article", async () => {
    const world = makeWorld();
    const token = await world.signIn();
    const post = await world.publish(token, { kind: "post", body: "One\r\n\r\n\r\n\r\n  two\u202E\u0007\t!  \n" });
    expect(post).toMatchObject({ kind: "post", title: "", cover: "", body: "One\n\n  two  !" });
    expect((await world.publish(token, { body: "नमस्ते ".repeat(2_800) })).words).toBe(2_800);
  });
});

describe("the feed", () => {
  it("pages through every live post once, newest first, and can show one kind", async () => {
    const world = makeWorld();
    await world.signIn(WRITER);
    const insert = world.db.raw.prepare(
      "INSERT INTO posts (id, author_id, kind, title, body, cover, words, status, created_at, live_at) VALUES (?, 'dev:writer@example.com', ?, 'T', 'b', 'bill', 1, 'live', 1, ?)",
    );
    for (let count = 0; count < 23; count += 1) {
      insert.run(`post-${String(count).padStart(2, "0")}`, count % 2 ? "post" : "article", Math.floor(count / 5));
    }
    const seen: string[] = [];
    let next: string | null = "";
    while (next !== null) {
      const page = await world.feed(`?limit=4&before=${next}`);
      seen.push(...page.posts.map(({ id }) => id));
      next = page.next;
    }
    expect(seen).toEqual([...seen].sort().reverse());
    expect(new Set(seen).size).toBe(23);
    expect((await world.feed("?kind=post")).posts).toHaveLength(11);
    expect((await world.feed("?kind=nonsense")).posts).toHaveLength(23);
  });

  it("counts each person's like once, and only on live posts", async () => {
    const world = makeWorld();
    const [writer, reader, owner] = [await world.signIn(WRITER), await world.signIn("reader@example.com"), await world.signIn()];
    const live = await world.publish(owner);
    const waiting = await world.publish(writer);
    const like = (id: string, method: string, token?: string) => world.call(`/posts/${id}/like`, { method, token });
    await like(live.id, "PUT", reader);
    await like(live.id, "PUT", reader);
    await like(live.id, "PUT", writer);
    await like(waiting.id, "PUT", reader);
    expect((await like(live.id, "PUT")).status).toBe(401);
    expect((await world.feed("", reader)).posts[0]).toMatchObject({ likes: 2, liked: true, mine: false });
    expect((await world.feed()).posts[0]).toMatchObject({ likes: 2, liked: false, mine: false });
    await like(live.id, "DELETE", reader);
    expect((await world.feed("", reader)).posts[0]).toMatchObject({ likes: 1, liked: false });
    expect(world.db.raw.prepare("SELECT COUNT(*) AS count FROM likes").get()).toEqual({ count: 1 });
    await world.call(`/posts/${live.id}`, { method: "DELETE", token: owner });
    expect(world.db.raw.prepare("SELECT COUNT(*) AS count FROM likes").get()).toEqual({ count: 0 });
  });

  it("cuts an article to plain words, and sends a short post whole", () => {
    const marked = "## Heading\n\n**Bold** and `code` with a [link](https://a.b).\n\n```\nsecret()\n```\n> quoted\n- item";
    expect(excerptOf(marked)).toBe("Bold and code with a link. quoted item");
    const long = excerptOf(words(100));
    expect(long.length).toBeLessThanOrEqual(181);
    expect(long).toMatch(/word\d+…$/);
    expect(excerptOf("a".repeat(500))).toHaveLength(181);
  });
});
