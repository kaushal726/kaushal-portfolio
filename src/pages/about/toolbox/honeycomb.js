const PITCH = { all: 114, picked: 146, rest: 58 };
const ROW = 0.87; // rows sit a little into each other
const FILL = 0.95; // how much of its place a bubble takes
const GAP = 36;
const GROUPS_WIDTH = 1.7; // the first column with its stagger and some air, in places

/** Places in staggered rows around 0,0. */
const rowsOf = (count, columns, pitch) =>
  Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / columns);
    const rows = Math.ceil(count / columns);
    const inRow = Math.min(columns, count - row * columns);
    const indent = Math.floor((columns - inRow) / 2); // whole places, so a short last row still sits in the gaps
    const shift = rows > 1 ? (row % 2 ? pitch : -pitch) / 4 : 0;
    return {
      x: ((index % columns) + indent - (columns - 1) / 2) * pitch + shift,
      y: (row - (rows - 1) / 2) * pitch * ROW,
    };
  });

const heightOf = (rows, pitch) => ((rows - 1) * ROW + 1) * pitch;

/** The picked group large, and the rest small below it, inside a width with its middle at `middle`. */
const gathered = (tools, picked, width, middle, pitch) => {
  const chosen = tools.filter(({ group }) => group === picked).length;
  const others = tools.length - chosen;
  const bigPitch = Math.min(PITCH.picked, width / (width > 700 ? 6.5 : 4.5));
  const bigColumns = Math.min(chosen > 6 ? Math.ceil(chosen / 2) : chosen, Math.floor(width / bigPitch - 0.49));
  const smallColumns = Math.floor(width / PITCH.rest - 0.5);
  const bigHeight = heightOf(Math.ceil(chosen / bigColumns), bigPitch);
  const smallHeight = heightOf(Math.ceil(others / smallColumns), PITCH.rest);
  const height = bigHeight + GAP + smallHeight;

  const big = rowsOf(chosen, bigColumns, bigPitch).map(({ x, y }) => ({
    x: x + middle,
    y: y + (bigHeight - height) / 2,
    scale: bigPitch / pitch,
  }));
  const small = rowsOf(others, smallColumns, PITCH.rest).map(({ x, y }) => ({
    x: x + middle,
    y: y + (height - smallHeight) / 2,
    scale: PITCH.rest / pitch,
    isSmall: true,
  }));
  return tools.map(({ group }) => (group === picked ? big : small).shift());
};

/**
 * Where each bubble goes, measured from the middle. The groups are the first column and stay where they are.
 * The tools fill the rest: each near its own group, or gathered when a group is picked.
 */
export function honeycomb(tools, groupCount, picked, available) {
  const columns = Math.min(8, Math.max(4, Math.floor(available / PITCH.all - 1.2)));
  const pitch = Math.min(PITCH.all, available / (columns + 1.75));
  const width = (columns + 1.75) * pitch; // on a wide screen the rest stays empty
  const rows = Math.ceil(tools.length / columns);
  const left = (pitch * 1.5 - width) / 2;
  const firstRow = Math.floor((rows - groupCount) / 2);

  const groups = Array.from({ length: groupCount }, (_, index) => {
    const row = firstRow + index;
    return { x: left + ((row % 2 ? 1 : -1) * pitch) / 4, y: (row - (rows - 1) / 2) * pitch * ROW };
  });
  const all = rowsOf(tools.length, columns, pitch)
    .map(({ x, y }) => ({ x: x + 0.625 * pitch, y, scale: 1 }))
    .sort((a, b) => a.x - b.x || a.y - b.y);
  const room = width - GROUPS_WIDTH * pitch;

  return {
    size: pitch * FILL,
    height: heightOf(rows, pitch),
    groups,
    places: picked === null ? all : gathered(tools, picked, room, (width - room) / 2, pitch),
  };
}
