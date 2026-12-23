import { covers } from "../components/illustrations/Cover";
import {
  ARTICLE,
  emptyPost,
  MAX_ARTICLE_LENGTH,
  MAX_POST_LENGTH,
  MIN_ARTICLE_WORDS,
} from "../content/community";

const KEY = "portfolio-draft";

/** The unsent draft kept on this device, or a blank one. */
export const readDraft = () => {
  try {
    const draft = { ...emptyPost, ...JSON.parse(localStorage.getItem(KEY)) };
    return covers.some(({ name }) => name === draft.cover) ? draft : { ...draft, cover: emptyPost.cover };
  } catch {
    return emptyPost;
  }
};

export const keepDraft = (draft) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    // Without storage the draft lasts until the page is closed.
  }
};

export const dropDraft = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing was kept, so there is nothing to drop.
  }
};

export const countWords = (text) => text.split(/\s+/).filter(Boolean).length;

/** A short line about the length: what is still needed, or what is left. */
export const lengthText = ({ kind, body }) => {
  const spare = (kind === ARTICLE ? MAX_ARTICLE_LENGTH : MAX_POST_LENGTH) - body.length;
  if (spare < 0) return `${-spare} letters too many`;
  if (kind !== ARTICLE) return `${spare} left`;
  const words = countWords(body);
  return words < MIN_ARTICLE_WORDS ? `${MIN_ARTICLE_WORDS - words} more words to go` : `${words} words`;
};

/** What stops a draft from being sent, or an empty string when it is ready. */
export const draftProblem = ({ kind, title, body }) => {
  const isArticle = kind === ARTICLE;
  if (isArticle && !title.trim()) return "Give it a title first.";
  if (!body.trim()) return "Write something first.";
  if (isArticle && countWords(body) < MIN_ARTICLE_WORDS) return `An article needs at least ${MIN_ARTICLE_WORDS} words.`;
  if (body.length > (isArticle ? MAX_ARTICLE_LENGTH : MAX_POST_LENGTH)) return "It’s too long. Trim it a little.";
  return "";
};
