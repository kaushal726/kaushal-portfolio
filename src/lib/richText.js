// Articles are plain text with a few marks. This turns them into blocks the page can draw, never into HTML.
const FENCE = /^```/;
const HEADING = /^#{1,3} +(.+)$/;
const QUOTE = /^> ?(.*)$/;
const ITEM = /^[-*] +(.+)$/;
const INLINE = /(\*\*[^*\n]{1,300}\*\*|`[^`\n]{1,300}`|\[[^\]\n]{1,300}\]\(https?:\/\/[^\s)]{1,600}\))/g;
const LINK = /^\[(.+)\]\((.+)\)$/;

const inlinePart = (text) => {
  if (text.startsWith("**")) return { type: "bold", text: text.slice(2, -2) };
  if (text.startsWith("`")) return { type: "code", text: text.slice(1, -1) };
  const [, label, href] = LINK.exec(text);
  return { type: "link", text: label, href };
};

/** Splits a line into plain text, bold, code and links. */
export const parseInline = (text) =>
  text
    .split(INLINE)
    .map((part, index) => (index % 2 ? inlinePart(part) : { type: "text", text: part }))
    .filter((part) => part.text);

/** Splits an article into { type, text } blocks. Lists have `items` instead of `text`. */
export const parseBlocks = (source) => {
  const blocks = [];
  let open = null; // the block that the next line may continue
  let inCode = false;

  const add = (type, line) => {
    if (open?.type === type) open.lines.push(line);
    else blocks.push((open = { type, lines: [line] }));
  };

  source.split("\n").forEach((line) => {
    if (FENCE.test(line)) {
      inCode = !inCode;
      open = null;
      if (inCode) blocks.push((open = { type: "code", lines: [] }));
    } else if (inCode) {
      open.lines.push(line);
    } else if (!line.trim()) {
      open = null;
    } else if (HEADING.test(line)) {
      add("heading", HEADING.exec(line)[1]);
      open = null;
    } else if (QUOTE.test(line)) {
      add("quote", QUOTE.exec(line)[1]);
    } else if (ITEM.test(line)) {
      add("list", ITEM.exec(line)[1]);
    } else {
      add("paragraph", line);
    }
  });

  return blocks.map(({ type, lines }) => (type === "list" ? { type, items: lines } : { type, text: lines.join("\n") }));
};
