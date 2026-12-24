const PHONE_COLUMNS = 3;
const TILE = { width: 132, room: 10 }; // the narrowest place for one tile, and the air around it
const ROW = { least: 124, most: 178 };
const TILE_TALLEST = 132;
const GAP = 14;
const AROUND_THE_ROOM = 404; // px of the window that the field above and the menu below take
const FRONT = { share: 0.36, wideShare: 0.56, height: 392, phoneHeight: 312 };
const MATCH = { height: 84, phoneHeight: 96, tallest: 121 };
const ONE_COLUMN = 3; // up to this many fit beside the large one, which is then wider
const EMPTY_ROOM = 160;

// The same "random" number between -1 and 1 every time
const wobble = (seed) => {
  const value = Math.sin(seed * 127.1 + 11.7) * 43758.5;
  return (value - Math.floor(value)) * 2 - 1;
};

/** Everything lies around the room, a little untidy. */
const scatter = (places, { width, viewport, phone }) => {
  const columns = phone ? PHONE_COLUMNS : Math.max(4, Math.min(Math.ceil(places.length / 3), Math.floor(width / TILE.width)));
  const rows = Math.ceil(places.length / columns);
  const cell = {
    width: width / columns,
    height: phone ? ROW.least : Math.max(ROW.least, Math.min(ROW.most, (viewport - AROUND_THE_ROOM) / rows)),
  };
  const size = { width: cell.width - TILE.room, height: Math.min(TILE_TALLEST, cell.height - GAP) };
  const spots = places.map((place, i) => {
    const row = Math.floor(i / columns);
    const inRow = row === rows - 1 ? places.length - row * columns : columns;
    const indent = ((columns - inRow) * cell.width) / 2;
    return [
      place,
      {
        ...size,
        state: "idle",
        x: indent + (i % columns) * cell.width + TILE.room / 2 + (wobble(i) * TILE.room) / 3,
        y: row * cell.height + (cell.height - size.height) / 2 + (wobble(i + 40) * (cell.height - size.height)) / 2,
        turn: wobble(i + 80) * 3,
      },
    ];
  });
  return { spots, height: rows * cell.height };
};

/** What was found comes to the front: the chosen one large, the others beside it (or under it on a phone). */
const gather = (results, active, { width, phone }) => {
  const others = results.filter((_, i) => i !== active);
  const columns = phone || width < 900 || others.length <= ONE_COLUMN ? 1 : 2;
  const share = others.length ? (columns === 1 && others.length <= ONE_COLUMN ? FRONT.wideShare : FRONT.share) : 1;
  const front = phone ? { width, height: FRONT.phoneHeight } : { width: width * share, height: FRONT.height };
  const rows = Math.ceil(others.length / columns);
  const left = phone ? 0 : front.width + GAP;
  const top = phone ? front.height + GAP : 0;
  const height = phone ? MATCH.phoneHeight : Math.min(MATCH.tallest, Math.max(MATCH.height, (front.height - GAP * (rows - 1)) / rows));
  const cardWidth = (width - left - GAP * (columns - 1)) / columns;

  const spots = others.map((place, i) => [
    place,
    {
      state: "match",
      width: cardWidth,
      height,
      x: left + (i % columns) * (cardWidth + GAP),
      y: top + Math.floor(i / columns) * (height + GAP),
      turn: 0,
    },
  ]);
  return {
    spots: [[results[active], { state: "front", ...front, x: 0, y: 0, turn: 0 }], ...spots],
    height: Math.max(front.height, top + rows * (height + GAP) - GAP),
  };
};

/** `{ spots: Map(place → { x, y, width, height, turn, state }), height }`. Places without a spot are out of sight. */
export const arrangeRoom = ({ results, active, typed, ...room }) => {
  if (!results.length || !room.width) return { spots: new Map(), height: EMPTY_ROOM };
  const { spots, height } = typed ? gather(results, active, room) : scatter(results, room);
  return { spots: new Map(spots), height };
};
