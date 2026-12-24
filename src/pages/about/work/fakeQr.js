// Something that looks like a QR code. It doesn't hold anything.
export const QR_SIZE = 21;
const CORNER = 7;

/** The three big squares, with the empty strip around them. Undefined outside them. */
const cornerCell = (x, y) => {
  const inX = x < CORNER + 1 ? x : x - (QR_SIZE - CORNER);
  const inY = y < CORNER + 1 ? y : y - (QR_SIZE - CORNER);
  const isMiddle = (at) => at >= -1 && at <= CORNER;
  if (!isMiddle(inX) || !isMiddle(inY) || (x > CORNER && y > CORNER)) return undefined;
  const fromMiddle = Math.max(Math.abs(inX - 3), Math.abs(inY - 3));
  return fromMiddle === 3 || fromMiddle <= 1;
};

const isDark = (x, y, seed) => {
  const mixed = Math.imul((x + 1) * 73856093 ^ (y + 1) * 19349663 ^ (seed + 1) * 83492791, 2654435761);
  return ((mixed ^ (mixed >>> 13)) & 7) > 3;
};

/** One SVG path with every dark square of code number `seed`. */
export const qrPath = (seed) => {
  let path = "";
  for (let y = 0; y < QR_SIZE; y += 1) {
    for (let x = 0; x < QR_SIZE; x += 1) {
      if (cornerCell(x, y) ?? isDark(x, y, seed)) path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return path;
};
