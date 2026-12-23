import {
  COVERS,
  MAX_ARTICLE_LENGTH,
  MAX_POST_LENGTH,
  MAX_TITLE_LENGTH,
  MIN_ARTICLE_WORDS,
} from "../constants.ts";
import { ApiError } from "../lib/http.ts";
import { cleanLine, cleanLines, oneOf } from "../lib/text.ts";
import { POST_KINDS, type PostDraft } from "./types.ts";

export const countWords = (text: string): number => text.split(/\s+/).filter(Boolean).length;

const readArticle = (body: Record<string, unknown>): PostDraft => {
  const text = cleanLines(body.body, MAX_ARTICLE_LENGTH);
  const title = cleanLine(body.title, MAX_TITLE_LENGTH);
  const words = countWords(text);
  if (!title || words < MIN_ARTICLE_WORDS) throw new ApiError("invalid");
  return { kind: "article", title, body: text, cover: oneOf(body.cover, COVERS), words };
};

const readPost = (body: Record<string, unknown>): PostDraft => {
  const text = cleanLines(body.body, MAX_POST_LENGTH);
  if (!text) throw new ApiError("invalid");
  return { kind: "post", title: "", body: text, cover: "", words: countWords(text) };
};

export const readPostDraft = (body: Record<string, unknown>): PostDraft =>
  oneOf(body.kind, POST_KINDS) === "article" ? readArticle(body) : readPost(body);
