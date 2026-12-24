import { signatureStrokes } from "../content/signatureStrokes";

const WRITING_TIME = 3.5; // seconds with the pen on the paper
const LIFT_TIME = 0.11; // between two strokes
const POINTS_PER_PIECE = 3;
const EDGE = 6; // a little wider than the ink, which the signature's own shape cuts back
const LONGEST_FRAME = 0.05;
const SPARK_GRAVITY = 900;
const SPARKS_PER_UNIT = 0.012; // for every unit the pen travels
const LAST_SPARKS = 18;

// How long each colour of fresh ink stays behind the pen, from the oldest to the newest
export const INK_SECONDS = [0.62, 0.46, 0.28, 0.14];

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// A hand slows down in tight bends: its speed follows the cube root of the bend's radius.
const penSpeed = (before, at, after) => {
  if (!before || !after) return 2.4;
  const a = distance(before, at);
  const b = distance(at, after);
  const c = distance(before, after);
  const area = Math.abs((at.x - before.x) * (after.y - before.y) - (after.x - before.x) * (at.y - before.y)) / 2;
  const radius = area ? (a * b * c) / (4 * area) : Infinity;
  return Math.cbrt(Math.max(12, Math.min(1500, radius)));
};

// A smooth line through the points from `from` to `to`
const curve = (points, from, to) => {
  let d = `M${points[from].x} ${points[from].y}`;
  for (let i = from; i < to; i += 1) {
    const [a, b, c, e] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    const near = (p, q, from2, side) => (p + (side * (q - from2)) / 6).toFixed(1);
    d += `C${near(b.x, c.x, a.x, 1)} ${near(b.y, c.y, a.y, 1)} ${near(c.x, e.x, b.x, -1)} ${near(c.y, e.y, b.y, -1)} ${c.x} ${c.y}`;
  }
  return d;
};

const readStroke = (line) => {
  const points = line.split(", ").map((point) => {
    const [x, y, half] = point.split(" ").map(Number);
    return { x, y, half };
  });
  let length = 0;
  let effort = 0;
  points.forEach((point, i) => {
    if (i) {
      const step = distance(points[i - 1], point);
      length += step;
      effort += step / penSpeed(points[i - 1], point, points[i + 1]);
    }
    Object.assign(point, { length, effort });
  });
  return { points, length, effort, d: curve(points, 0, points.length - 1) };
};

const createPlan = () => {
  const strokes = signatureStrokes.map(readStroke);
  const pace = WRITING_TIME / strokes.reduce((sum, { effort }) => sum + effort, 0);
  let clock = 0;
  strokes.forEach((stroke) => {
    stroke.points.forEach((point) => Object.assign(point, { time: clock + point.effort * pace }));
    clock += stroke.effort * pace + LIFT_TIME;
  });
  const pieces = strokes.flatMap(({ points }) => {
    const list = [];
    for (let from = 0; from < points.length - 1; from += POINTS_PER_PIECE) {
      const to = Math.min(points.length - 1, from + POINTS_PER_PIECE);
      list.push({
        d: curve(points, from, to),
        width: 2 * Math.max(...points.slice(from, to + 1).map(({ half }) => half)) + EDGE,
        start: points[from].time,
        end: points[to].time,
      });
    }
    return list;
  });
  return { strokes, pieces, duration: clock - LIFT_TIME };
};

/** `strokes` (one for each time the pen touches the paper), the short `pieces` they are drawn in, and the `duration`. */
export const signaturePlan = createPlan();

// Where the pen is on a stroke at `time`
const pointAt = ({ points }, time) => {
  if (time <= points[0].time) return points[0];
  const next = points.findIndex((point) => point.time > time);
  if (next < 0) return points[points.length - 1];
  const [a, b] = [points[next - 1], points[next]];
  const part = (time - a.time) / (b.time - a.time);
  const mix = (key) => a[key] + (b[key] - a[key]) * part;
  return { x: mix("x"), y: mix("y"), length: mix("length") };
};

const createSparks = (elements) => {
  const sparks = elements.map((element) => ({ element, life: 0 }));
  let next = 0;
  return {
    throwOne: ({ x, y }, force) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = force * (0.35 + Math.random());
      const life = 0.45 + Math.random() * 0.5;
      Object.assign(sparks[next], { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - force * 0.5, life, full: life });
      next = (next + 1) % sparks.length;
    },
    move: (seconds) => {
      sparks.forEach((spark) => {
        if (spark.life <= 0) return;
        spark.life -= seconds;
        spark.vy += SPARK_GRAVITY * seconds;
        spark.x += spark.vx * seconds;
        spark.y += spark.vy * seconds;
        const size = Math.max(0, spark.life / spark.full);
        spark.element.setAttribute("transform", `translate(${spark.x.toFixed(1)} ${spark.y.toFixed(1)}) scale(${size.toFixed(2)})`);
      });
    },
    clear: () =>
      sparks.forEach((spark) => {
        spark.life = 0;
        spark.element.setAttribute("transform", "scale(0)");
      }),
    busy: () => sparks.some(({ life }) => life > 0),
  };
};

/**
 * Writes the signature into the SVG parts it is given, once for every `write()`.
 * `onMove({ x, y })` follows the pen and `onDone()` comes when the last dot is set.
 */
export const createSignaturePen = ({ pieces, trails, tip, sparks: sparkElements, onMove, onDone }) => {
  const { strokes, pieces: plan, duration } = signaturePlan;
  const longestInk = Math.max(...INK_SECONDS);
  const sparks = createSparks(sparkElements);
  const drawn = plan.map(() => -1);
  let frame = 0;

  const drawInk = (time) =>
    plan.forEach(({ start, end }, i) => {
      const part = Math.max(0, Math.min(1, (time - start) / (end - start)));
      if (part === drawn[i]) return;
      drawn[i] = part;
      pieces[i].style.visibility = part ? "visible" : "hidden";
      pieces[i].style.strokeDashoffset = 1 - part;
    });

  const drawTrails = (time) =>
    strokes.forEach((stroke, s) => {
      const [first, last] = [stroke.points[0].time, stroke.points[stroke.points.length - 1].time];
      INK_SECONDS.forEach((seconds, i) => {
        const trail = trails[s * INK_SECONDS.length + i];
        const shown = time > first && time - seconds < last;
        trail.style.visibility = shown ? "visible" : "hidden";
        if (!shown) return;
        const from = pointAt(stroke, time - seconds).length;
        const to = pointAt(stroke, time).length;
        trail.style.strokeDasharray = `0 ${from} ${to - from} ${stroke.length * 2}`;
      });
    });

  const write = () => {
    let time = 0;
    let last;
    let travelled = 0;
    let before = null;
    let done = false;
    cancelAnimationFrame(frame);

    const step = (now) => {
      const seconds = Math.min(LONGEST_FRAME, (now - (last ?? now)) / 1000);
      last = now;
      time += seconds;
      drawInk(time);
      drawTrails(time);

      const stroke = strokes.find(({ points }) => time >= points[0].time && time <= points[points.length - 1].time);
      tip.style.opacity = stroke ? 1 : 0;
      if (stroke) {
        const pen = pointAt(stroke, time);
        tip.setAttribute("transform", `translate(${pen.x.toFixed(1)} ${pen.y.toFixed(1)})`);
        onMove(pen);
        travelled += before ? distance(before, pen) * SPARKS_PER_UNIT : 0;
        for (; travelled >= 1; travelled -= 1) sparks.throwOne(pen, 170);
        before = pen;
      }
      if (!done && time >= duration) {
        done = true;
        const { points } = strokes[strokes.length - 1];
        for (let i = 0; i < LAST_SPARKS; i += 1) sparks.throwOne(points[points.length - 1], 420);
        onDone();
      }
      sparks.move(seconds);

      if (time < duration + longestInk || sparks.busy()) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  return {
    write,
    stop: () => {
      cancelAnimationFrame(frame);
      sparks.clear();
    },
  };
};
