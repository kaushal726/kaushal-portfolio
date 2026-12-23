/** What a visitor sends. Each stroke is a flat [x, y, x, y, ...] list of whole numbers. */
export interface NoteDraft {
  name: string;
  message: string;
  strokes: number[][];
  ink: string;
  paper: string;
}

export interface Note extends NoteDraft {
  id: string;
  createdAt: number;
}

export type NoteStatus = "waiting" | "pinned";

export interface NotePage {
  notes: Note[];
  /** Send it back as `before` to get the next page. Null on the last one. */
  next: string | null;
}
