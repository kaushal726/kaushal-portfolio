const REACH = 4.5; // how far a pupil moves, in px of its drawing
const NEAR = 60; // px; closer than this the eyes turn less

/** Turns the eyes inside `element` from the point they sit at towards another. Its CSS reads --look-x and --look-y. */
export const turnEyes = (element, from, to) => {
  const x = to.x - from.x;
  const y = to.y - from.y;
  const far = Math.max(Math.hypot(x, y), NEAR);
  element.style.setProperty("--look-x", `${(x / far) * REACH}px`);
  element.style.setProperty("--look-y", `${(y / far) * REACH}px`);
};
