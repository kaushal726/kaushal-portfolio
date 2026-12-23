const EXCERPT_LENGTH = 180;

/** How much of an article is read from the database to make its excerpt. */
export const EXCERPT_SOURCE_LENGTH = 1_200;

/** The first lines of an article as plain words, without headings, code or other marks. */
export function excerptOf(body: string): string {
  const text = body
    .replace(/```[\s\S]*?(```|$)/g, " ")
    .replace(/^#{1,6} .*$/gm, " ")
    .replace(/^(> |- )/gm, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*|`/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= EXCERPT_LENGTH) return text;
  const cut = text.slice(0, EXCERPT_LENGTH);
  const lastSpace = cut.lastIndexOf(" ");
  return `${lastSpace > EXCERPT_LENGTH / 2 ? cut.slice(0, lastSpace) : cut}…`;
}
