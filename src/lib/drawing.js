/** Turns a flat [x, y, x, y, ...] list into a smooth SVG path that curves through the middle of each step. */
export const strokePath = (points) => {
  const [startX, startY] = points;
  if (points.length === 2) return `M${startX} ${startY}h.1`;
  let path = `M${startX} ${startY}`;
  for (let i = 2; i < points.length - 2; i += 2) {
    const middleX = (points[i] + points[i + 2]) / 2;
    const middleY = (points[i + 1] + points[i + 3]) / 2;
    path += `Q${points[i]} ${points[i + 1]} ${middleX} ${middleY}`;
  }
  return `${path}L${points.at(-2)} ${points.at(-1)}`;
};

export const countPoints = (strokes) => strokes.reduce((total, stroke) => total + stroke.length / 2, 0);
