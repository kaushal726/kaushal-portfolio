import { ARTICLE, POST } from "./community";

// Fills the feed until enough visitors have written.
const ID_PREFIX = "first-";
const FULL_FEED = 3;

const day = (date) => new Date(2026, 11, date, 10).getTime();
const wordsIn = (text) => text.split(/\s+/).length;

const firstPosts = [
  {
    kind: POST,
    name: "Rahul Kumar",
    liveAt: day(23),
    body: "Kaushal told me to write something nice here. Nice website, bhai. Now give me my charger back.",
  },
  {
    kind: ARTICLE,
    name: "Anshuman Kesari",
    liveAt: day(21),
    cover: "index",
    title: "Two hours, wrong folder",
    body: `My app was broken for two hours last night. Whatever I changed, nothing showed up. I restarted the server, then the laptop, then I blamed the cache, because everyone blames the cache.

At 1 am I called a friend. He looked at my screen for maybe five seconds and said, “Bro, which folder is this?”

Wrong one. I had two copies of the same project open. I was fixing one and running the other.

He has already told this to everyone we know, so I’m putting it here in my own words before he makes it worse.

Close your old windows. That’s it, that’s the whole lesson.`,
  },
  {
    kind: POST,
    name: "Mohit Kumar",
    liveAt: day(18),
    body: "I said I’ll go to the gym after this one last bug. It’s been three weeks. The bug is doing great.",
  },
].map(({ name, title = "", cover = "", body, ...post }, index) => ({
  id: `${ID_PREFIX}${index + 1}`,
  status: "live",
  author: { name },
  words: wordsIn(body),
  title,
  cover,
  body,
  ...post,
}));

export const firstPost = (id) => firstPosts.find((post) => post.id === id);

/** The visitors' own posts first, then as many of these as it takes to fill the feed. `kind` is empty for both kinds. */
export const withFirstPosts = (posts, kind) =>
  [...posts, ...firstPosts.filter((post) => !kind || post.kind === kind)].slice(0, Math.max(FULL_FEED, posts.length));
