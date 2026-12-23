// The API (api/src/constants.ts) uses the same names, sizes and limits.
export const INKS = {
  black: "#14141A",
  teal: "#0C808D",
  blue: "#2F6BE8",
  green: "#1F8F4E",
  red: "#C21F4E",
};

export const PAPERS = {
  yellow: "#FFE48A",
  aqua: "#A9DDE0",
  blue: "#BCD6FF",
  green: "#BDE7C8",
  pink: "#FFD0DC",
};

export const DRAWING = { width: 440, height: 220 };
export const MAX_STROKES = 120;
export const MAX_POINTS = 1500;
export const MAX_MESSAGE_LENGTH = 90;
export const MAX_NAME_LENGTH = 24;

export const emptyNote = { name: "", message: "", strokes: [], ink: "black", paper: "yellow" };
