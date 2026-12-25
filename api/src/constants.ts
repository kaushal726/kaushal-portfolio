/** Limits and fixed values. Defined once, imported everywhere. */

export const DAY_MS = 86_400_000;

export const SESSION_DAYS = 183; // six months. The site's SignInSheet.js says so too
export const MIN_SECRET_BYTES = 32;
export const GOOGLE_CERTS_URL = "https://www.googleapis.com/oauth2/v3/certs";
export const GOOGLE_ISSUERS = ["https://accounts.google.com", "accounts.google.com"];
export const GOOGLE_PICTURE_ORIGIN = "https://lh3.googleusercontent.com/";
export const DEV_USER_PREFIX = "dev:";
export const MAX_USER_NAME_LENGTH = 40;
export const CORS_MAX_AGE_SECONDS = 86_400;
export const MAX_BODY_BYTES = 100_000;

// The site's src/content/guestbook.js uses the same names, colours and sizes.
export const INKS = ["black", "teal", "blue", "green", "red"];
export const PAPERS = ["yellow", "aqua", "blue", "green", "pink"];
export const DRAWING_WIDTH = 440;
export const DRAWING_HEIGHT = 220;
export const MAX_STROKES = 120;
export const MAX_POINTS = 1_500;
export const MAX_MESSAGE_LENGTH = 90;
export const MAX_NAME_LENGTH = 24;

// The site's src/content/community.js uses the same names and limits.
export const COVERS = ["bill", "offline", "type", "index", "summit", "pattern"];
export const MAX_TITLE_LENGTH = 90;
export const MAX_POST_LENGTH = 280;
export const MAX_ARTICLE_LENGTH = 20_000;
export const MIN_ARTICLE_WORDS = 50;

export const MAX_POSTS_PER_PAGE = 24;
export const MAX_POSTS_PER_DAY = 5;
export const MAX_WAITING_POSTS = 300;
/** Lists of waiting posts, or of one person's own, are short enough to send whole. */
export const MAX_POSTS_UNPAGED = 100;

export const MAX_NOTES_PER_PAGE = 24;
export const MAX_NOTES_PER_DAY = 5;
/** New notes stop here until the owner looks through them, so nobody can fill the database. */
export const MAX_WAITING_NOTES = 300;
