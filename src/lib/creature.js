import { DRAWING, MAX_POINTS } from "../content/guestbook";
import { countPoints } from "./drawing";

const MARGIN = 24; // around a drawing on a note
const OWN_FACE = 3; // strokes; whoever draws that many has most likely drawn a face too

const pairs = (stroke) =>
  Array.from({ length: stroke.length / 2 }, (_, index) => [stroke[index * 2], stroke[index * 2 + 1]]);

export const boundsOf = (strokes) => {
  const points = strokes.flatMap(pairs);
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [left, top] = [Math.min(...xs), Math.min(...ys)];
  return { left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
};

export const lengthOf = (stroke) =>
  pairs(stroke).reduce(
    (sum, [x, y], index, all) => (index ? sum + Math.hypot(x - all[index - 1][0], y - all[index - 1][1]) : 0),
    0,
  );

/** Where the ends of a stroke nearly meet it is a shape, and gets a colour. */
export const isShape = (stroke) =>
  Math.hypot(stroke[0] - stroke.at(-2), stroke[1] - stroke.at(-1)) < lengthOf(stroke) * 0.3;

/** What it takes to bring a drawing to life: where the eyes and the legs go, and how big they are. */
export const bodyOf = (strokes) => {
  const { left, top, width, height } = boundsOf(strokes);
  const size = Math.min(26, Math.max(11, Math.min(width, height) * 0.13));
  return {
    size,
    x: left + width / 2,
    y: top + height * 0.42,
    top,
    floor: top + height,
    legs: Math.max(12, width * 0.17),
    hasFace: strokes.length < OWN_FACE,
  };
};

/** The same drawing, as large as fits on a note. */
export const fitToNote = (strokes) => {
  const { left, top, width, height } = boundsOf(strokes);
  const scale = Math.min(
    (DRAWING.width - MARGIN * 2) / Math.max(width, 1),
    (DRAWING.height - MARGIN * 2) / Math.max(height, 1),
  );
  const moveX = (DRAWING.width - width * scale) / 2 - left * scale;
  const moveY = (DRAWING.height - height * scale) / 2 - top * scale;
  const every = Math.ceil(countPoints(strokes) / MAX_POINTS);
  return strokes.map((stroke) =>
    pairs(stroke)
      .filter((_, index) => index % every === 0)
      .flatMap(([x, y]) => [Math.round(x * scale + moveX), Math.round(y * scale + moveY)]),
  );
};
