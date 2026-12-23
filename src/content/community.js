// The API (api/src/constants.ts) uses the same names and limits.
export const ARTICLE = "article";
export const POST = "post";

export const MAX_TITLE_LENGTH = 90;
export const MAX_POST_LENGTH = 280;
export const MAX_ARTICLE_LENGTH = 20000;
export const MIN_ARTICLE_WORDS = 50;

export const emptyPost = { kind: ARTICLE, title: "", body: "", cover: "bill" };

export const statusText = {
  waiting: "Waiting for Kaushal",
  declined: "Not published",
};
