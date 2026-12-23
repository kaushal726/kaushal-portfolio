const CURSOR = /^(\d{1,16})\.([\w-]{1,64})$/;

/** Where a page ended: the time and the id of its last item. Anything unreadable means the first page. */
export const readCursor = (text: string | undefined): { time: number | null; id: string | null } => {
  const match = CURSOR.exec(text ?? "");
  return match ? { time: Number(match[1]), id: match[2] } : { time: null, id: null };
};

export const writeCursor = (time: number, id: string): string => `${time}.${id}`;

export const readLimit = (text: string | undefined, most: number): number => {
  const asked = Number(text);
  return Number.isInteger(asked) && asked > 0 ? Math.min(asked, most) : most;
};
