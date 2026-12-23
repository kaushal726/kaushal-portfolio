export const POST_KINDS = ["article", "post"] as const;
export type PostKind = (typeof POST_KINDS)[number];
export type PostStatus = "waiting" | "live" | "declined";

export interface PostDraft {
  kind: PostKind;
  title: string;
  /** Plain text with a few marks, such as **bold** and ## headings. The site never treats it as HTML. */
  body: string;
  cover: string;
  words: number;
}

export interface Post extends PostDraft {
  id: string;
  status: PostStatus;
  /** Goes up with every edit. The owner sends it back to show which text they read. */
  revision: number;
  createdAt: number;
  liveAt: number | null;
  likes: number;
  /** About the person asking: whether they liked it, and whether they wrote it. */
  liked: boolean;
  mine: boolean;
  author: { name: string; picture: string | null };
}

/** A post in a list: an article's body is cut down to its first lines. */
export interface PostPage {
  posts: Post[];
  next: string | null;
}
