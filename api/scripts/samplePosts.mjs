/* Prints SQL that puts a few made-up posts into the LOCAL database, to see the Community page with something on it. */
const HOUR_MS = 3_600_000;

const filler = Array.from({ length: 4 }, () =>
  "This is sample text, here only to show how a longer article looks on the page. It talks about nothing in particular, at a comfortable length, so that lines wrap the way real ones do.",
).join("\n\n");

const article = `${filler.split("\n\n")[0]}

## Start with the smallest thing

A line with **bold words**, some \`inline code\` and [a link](https://example.com).

- The first point
- The second point, which is a little longer than the first
- The third point

> A short line that deserves more room.

\`\`\`
const total = items.reduce((sum, item) => sum + item.price, 0);
console.log(total);
\`\`\`

## Then make it boring

${filler}`;

const posts = [
  ["article", "Sample: a page that loads before you blink", article, "index", "live"],
  ["post", "", "Sample post: closed eleven browser tabs today without reading them. Nothing happened.", "", "live"],
  ["article", "Sample: what an offline app taught me", article, "offline", "live"],
  ["article", "Sample: letters people can actually read", article, "type", "live"],
  ["post", "", "Sample post: naming things is hard because you’re really deciding what they are.", "", "live"],
  ["post", "", "Sample post: write the error message first.", "", "live"],
  ["article", "Sample: one long walk, no phone", article, "summit", "live"],
  ["article", "Sample: a pattern in the noise", article, "pattern", "live"],
  ["post", "", "Sample post: the best refactor this week was a deleted file.", "", "live"],
  ["article", "Sample: paper bills and patience", article, "bill", "live"],
  ["article", "Sample: waiting for your answer", article, "summit", "waiting"],
  ["post", "", "Sample post: this one is waiting too.", "", "waiting"],
];

const text = (value) => `'${value.replaceAll("'", "''")}'`;
const now = Date.now();

const rows = posts.map(([kind, title, body, cover, status], index) => {
  const time = now - (index + 1) * 9 * HOUR_MS;
  const words = body.split(/\s+/).length;
  return `('sample-${index + 1}', 'sample-writer-${(index % 3) + 1}', '${kind}', ${text(title)}, ${text(body)}, '${cover}', ${words}, '${status}', ${time}, ${status === "live" ? time : "NULL"})`;
});

console.log(`INSERT OR REPLACE INTO users (id, email, name, picture, created_at) VALUES
('sample-writer-1', 'one@example.com', 'Sample Writer', NULL, ${now}),
('sample-writer-2', 'two@example.com', 'Another Sample', NULL, ${now}),
('sample-writer-3', 'three@example.com', 'Third Sample', NULL, ${now});
INSERT OR REPLACE INTO posts (id, author_id, kind, title, body, cover, words, status, created_at, live_at) VALUES
${rows.join(",\n")};`);
