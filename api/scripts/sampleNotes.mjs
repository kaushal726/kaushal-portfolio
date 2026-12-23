/* Prints SQL that puts a few made-up notes on the wall of the LOCAL database, to see the page with something on it. */
const HOUR_MS = 3_600_000;

const STEP = 6;

/** Straight lines through the given corners, with enough points in between to look hand-drawn when smoothed. */
const line = (...corners) => {
  const points = corners.slice(0, 2);
  for (let i = 2; i < corners.length; i += 2) {
    const [fromX, fromY, toX, toY] = corners.slice(i - 2, i + 2);
    const steps = Math.ceil(Math.hypot(toX - fromX, toY - fromY) / STEP);
    for (let step = 1; step <= steps; step += 1) {
      points.push(Math.round(fromX + ((toX - fromX) * step) / steps), Math.round(fromY + ((toY - fromY) * step) / steps));
    }
  }
  return points;
};
const circle = (cx, cy, radius) =>
  Array.from({ length: 33 }, (_, step) => {
    const angle = (step / 32) * Math.PI * 2;
    return [Math.round(cx + Math.cos(angle) * radius), Math.round(cy + Math.sin(angle) * radius)];
  }).flat();
const star = line(...Array.from({ length: 11 }, (_, step) => {
  const angle = (step / 10) * Math.PI * 2 - Math.PI / 2;
  const radius = step % 2 ? 38 : 88;
  return [Math.round(220 + Math.cos(angle) * radius), Math.round(112 + Math.sin(angle) * radius)];
}).flat());
const wave = Array.from({ length: 61 }, (_, step) => [40 + step * 6, Math.round(110 - Math.sin(step / 6) * 60)]).flat();

const notes = [
  ["Came for the transaction demo, stayed for the wall.", "teal", "yellow", [wave]],
  ["Hello from the second bench of a very long lecture.", "blue", "blue", [line(120, 160, 120, 80, 220, 28, 320, 80, 320, 160, 120, 160), line(190, 160, 190, 112, 250, 112, 250, 160)]],
  ["Your stumps are too close together. Otherwise, lovely.", "black", "aqua", [line(160, 180, 160, 40), line(220, 180, 220, 40), line(280, 180, 280, 40), line(148, 36, 292, 36)]],
  ["Shipping is a feature.", "red", "green", [line(220, 20, 250, 60, 256, 140, 184, 140, 190, 60, 220, 20), circle(220, 80, 14), line(196, 144, 220, 190, 244, 144)]],
  ["Left a star here so I can find it again.", "teal", "pink", [star]],
  ["Tell the bugs I said hello.", "black", "blue", [circle(220, 120, 46), line(220, 74, 220, 166), line(184, 92, 150, 66), line(256, 92, 290, 66), line(174, 120, 132, 120), line(266, 120, 308, 120), line(186, 150, 152, 178), line(254, 150, 288, 178)]],
  ["", "green", "yellow", [circle(170, 90, 10), circle(270, 90, 10), line(130, 130, 160, 162, 220, 176, 280, 162, 310, 130)]],
  ["No drawing, just respect.", "black", "pink", []],
  ["Namaste from Ranchi.", "red", "aqua", [line(60, 180, 160, 60, 220, 130, 280, 40, 380, 180), circle(340, 50, 20)]],
  ["Which font is this?", "blue", "green", [line(150, 170, 220, 40, 290, 170), line(176, 124, 264, 124)]],
];

const text = (value) => `'${value.replaceAll("'", "''")}'`;
const now = Date.now();

const rows = notes.map(([message, ink, paper, strokes], index) => {
  const number = index + 1;
  return `('sample-${number}', 'Sample note ${number}', ${text(message)}, ${text(JSON.stringify(strokes))}, '${ink}', '${paper}', 'pinned', NULL, ${now - number * HOUR_MS})`;
});

console.log(`INSERT OR REPLACE INTO notes (id, name, message, strokes, ink, paper, status, sender, created_at) VALUES\n${rows.join(",\n")};`);
