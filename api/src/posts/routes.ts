import { Hono, type Context } from "hono";
import { currentUser, requireOwner } from "../auth/guards.ts";
import { isOwner } from "../auth/users.ts";
import { MAX_POSTS_PER_PAGE } from "../constants.ts";
import type { AppEnv } from "../env.ts";
import { ApiError, readJson } from "../lib/http.ts";
import { readLimit } from "../lib/paging.ts";
import {
  addPost,
  editPost,
  findPost,
  listLivePosts,
  listOwnPosts,
  listWaitingPosts,
  removePost,
  reviewPost,
  setLike,
} from "./store.ts";
import { POST_KINDS } from "./types.ts";
import { readPostDraft } from "./validate.ts";

/** The post as the person asking may see it: live ones for everyone, others for their author and the owner. */
async function visiblePost(c: Context<AppEnv>, id: string) {
  const viewer = c.get("user");
  const post = await findPost(c.env.DB, id, viewer?.id ?? null);
  const mayRead = post && (post.status === "live" || post.mine || (viewer && isOwner(c.env, viewer)));
  if (!mayRead) throw new ApiError("not_found");
  return post;
}

const writeOptions = (c: Context<AppEnv>) => {
  const user = currentUser(c);
  return { authorId: user.id, goesLive: isOwner(c.env, user), nowMs: Date.now() };
};

export const postRoutes = new Hono<AppEnv>();

postRoutes.get("/posts", async (c) => {
  const page = await listLivePosts(c.env.DB, {
    viewerId: c.get("user")?.id ?? null,
    kind: POST_KINDS.find((kind) => kind === c.req.query("kind")) ?? null,
    limit: readLimit(c.req.query("limit"), MAX_POSTS_PER_PAGE),
    before: c.req.query("before"),
  });
  return c.json(page);
});

postRoutes.post("/posts", async (c) => {
  const options = writeOptions(c);
  const id = await addPost(c.env.DB, readPostDraft(await readJson(c)), options);
  if (!id) throw new ApiError("too_many");
  return c.json({ post: await visiblePost(c, id) }, 201);
});

postRoutes.get("/posts/mine", async (c) => c.json({ posts: await listOwnPosts(c.env.DB, currentUser(c).id) }));

postRoutes.get("/posts/waiting", requireOwner, async (c) =>
  c.json({ posts: await listWaitingPosts(c.env.DB, currentUser(c).id) }),
);

postRoutes.get("/posts/:id", async (c) => c.json({ post: await visiblePost(c, c.req.param("id")) }));

postRoutes.put("/posts/:id", async (c) => {
  const options = writeOptions(c);
  const id = c.req.param("id");
  if (!(await editPost(c.env.DB, id, readPostDraft(await readJson(c)), options))) throw new ApiError("not_found");
  return c.json({ post: await visiblePost(c, id) });
});

postRoutes.delete("/posts/:id", async (c) => {
  const user = currentUser(c);
  if (!(await removePost(c.env.DB, c.req.param("id"), user.id, isOwner(c.env, user)))) throw new ApiError("not_found");
  return c.json({ ok: true });
});

for (const [action, status] of [["publish", "live"], ["decline", "declined"]] as const) {
  postRoutes.post(`/posts/:id/${action}`, requireOwner, async (c) => {
    const { revision } = await readJson(c);
    if (typeof revision !== "number") throw new ApiError("invalid");
    const done = await reviewPost(c.env.DB, c.req.param("id") ?? "", revision, status, Date.now());
    if (!done) throw new ApiError("changed");
    return c.json({ ok: true });
  });
}

postRoutes.put("/posts/:id/like", async (c) => {
  await setLike(c.env.DB, c.req.param("id"), currentUser(c).id, true);
  return c.json({ ok: true });
});

postRoutes.delete("/posts/:id/like", async (c) => {
  await setLike(c.env.DB, c.req.param("id"), currentUser(c).id, false);
  return c.json({ ok: true });
});
