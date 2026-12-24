// Where everything stands on the metro map. The main line goes right along the top, round the bend, and back left.
export const WIDTH = 1200;
export const HEIGHT = 490;

const TOP = 92;
const BOTTOM = 300;
const SIDINGS = 430;
const START = 90;
const BEND = 1050;
const END = 360;
const RADIUS = (BOTTOM - TOP) / 2;

const onTop = (x) => ({ x, y: TOP, at: x - START, label: "below" });
const onBottom = (x) => ({ x, y: BOTTOM, at: BEND - START + Math.PI * RADIUS + (BEND - x), label: "above" });
// A stop beside the line: it leaves from another stop.
const beside = (from, x, y = SIDINGS, label = "below") => ({
  x,
  y,
  label,
  at: from.at,
  siding: `M${from.x} ${from.y}C${from.x} ${from.y + 62} ${x} ${y - 78} ${x} ${y}`,
});

const screens = { ...onTop(START), label: "left" };
const modules = onBottom(660);
const mongo = onBottom(END);

export const places = {
  Screens: screens,
  "Server data": onTop(270),
  "Local state": beside(screens, START, 206, "right"),
  "Rate limit": onTop(480),
  Headers: onTop(650),
  Gzip: onTop(810),
  Origins: onTop(970),
  Identity: onBottom(1010),
  "Plan check": onBottom(860),
  "12 modules": modules,
  "PDF invoices": beside(modules, 530),
  Excel: beside(modules, 650),
  Email: beside(modules, 750),
  "Scheduled jobs": beside(modules, 880),
  MongoDB: mongo,
  Transactions: beside(mongo, 210),
  "Expiring codes": beside(mongo, 370),
};

export const mainLine = `M${START} ${TOP}H${BEND}A${RADIUS} ${RADIUS} 0 0 1 ${BEND} ${BOTTOM}H${END}`;

// The same line again, in one piece for each layer, so each has its own colour.
export const linePieces = [
  `M${START} ${TOP}H375`,
  `M375 ${TOP}H${BEND}A${RADIUS} ${RADIUS} 0 0 1 ${BEND} ${BOTTOM}H760`,
  `M760 ${BOTTOM}H510`,
  `M510 ${BOTTOM}H${END}`,
];

export const layerNames = [
  { x: START, y: 30, align: "start" },
  { x: 480, y: 30, align: "start" },
  { x: 660, y: 212, align: "middle" },
  { x: END, y: 212, align: "middle" },
];
