import { ApiError } from "./http.ts";

// Control characters, and invisible ones that can reorder or hide the text around them.
const UNSAFE_CHARACTERS = /[\p{Cc}\u200B\u200E\u200F\u2028-\u202E\u2060-\u2069\uFEFF]/gu;
const LINE_BREAK = /\r\n?|\n/;

const withoutUnsafe = (text: string): string => text.replace(UNSAFE_CHARACTERS, "");

const withinLimit = (text: string, maxLength: number): string => {
  if (text.length > maxLength) throw new ApiError("invalid");
  return text;
};

/** One tidy line of text. */
export function cleanLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") throw new ApiError("invalid");
  return withinLimit(withoutUnsafe(value.replace(/\s+/g, " ")).trim(), maxLength);
}

/** Text that keeps its line breaks and indents, with no more than one empty line in a row. */
export function cleanLines(value: unknown, maxLength: number): string {
  if (typeof value !== "string") throw new ApiError("invalid");
  const lines = value.split(LINE_BREAK).map((line) => withoutUnsafe(line.replaceAll("\t", "  ")).trimEnd());
  return withinLimit(lines.join("\n").replace(/\n{3,}/g, "\n\n").trim(), maxLength);
}

export function oneOf<Option extends string>(value: unknown, options: readonly Option[]): Option {
  const match = options.find((option) => option === value);
  if (match === undefined) throw new ApiError("invalid");
  return match;
}
