import {
  DRAWING_HEIGHT,
  DRAWING_WIDTH,
  INKS,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  MAX_POINTS,
  MAX_STROKES,
  PAPERS,
} from "../constants.ts";
import { ApiError } from "../lib/http.ts";
import { cleanLine, oneOf } from "../lib/text.ts";
import type { NoteDraft } from "./types.ts";

const isOnPaper = (value: unknown, index: number): boolean =>
  Number.isInteger(value) && (value as number) >= 0 && (value as number) <= (index % 2 ? DRAWING_HEIGHT : DRAWING_WIDTH);

const isStroke = (value: unknown): value is number[] =>
  Array.isArray(value) && value.length >= 2 && value.length % 2 === 0 && value.every(isOnPaper);

const readStrokes = (value: unknown): number[][] => {
  if (!Array.isArray(value) || value.length > MAX_STROKES || !value.every(isStroke)) throw new ApiError("invalid");
  const points = value.reduce((total, stroke) => total + stroke.length / 2, 0);
  if (points > MAX_POINTS) throw new ApiError("invalid");
  return value;
};

/** A note needs a name, and something drawn or written. */
export function readDraft(body: Record<string, unknown>): NoteDraft {
  const draft = {
    name: cleanLine(body.name, MAX_NAME_LENGTH),
    message: cleanLine(body.message, MAX_MESSAGE_LENGTH),
    strokes: readStrokes(body.strokes),
    ink: oneOf(body.ink, INKS),
    paper: oneOf(body.paper, PAPERS),
  };
  if (!draft.name || (!draft.message && !draft.strokes.length)) throw new ApiError("invalid");
  return draft;
}
