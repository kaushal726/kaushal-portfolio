import { useCallback, useEffect, useRef, useState } from "react";
import { lengthOf } from "../lib/creature";
import { strokePath } from "../lib/drawing";
import { prefersReducedMotion } from "../lib/media";

const COLORS = ["#ffd23f", "#6fa4ff", "#4fc98a", "#b99cff", "#ffffff"];
const MOST = 6; // at a time. The oldest one leaves
const SMALLEST_STEP = 4; // px
const SHORTEST = 24; // px; less is a tap
const PAUSE = 850; // ms after the last line, in case another one follows
const DEMO_WAIT = 900;
const DEMO_TIME = 1500;

// A lopsided potato, around 0,0 and about 1 wide
const DEMO = [
  -0.46, 0.08, -0.5, -0.16, -0.34, -0.38, -0.08, -0.42, 0.14, -0.34, 0.36, -0.4, 0.52, -0.2, 0.48, 0.1, 0.38, 0.34, 0.1,
  0.4, -0.18, 0.36, -0.38, 0.3, -0.46, 0.06,
];

const demoStroke = ({ x, y, size }) => DEMO.map((value, index) => (index % 2 ? y : x) + value * size);

/**
 * Takes lines drawn on an <svg>, and brings them to life once the hand rests. The line being drawn skips React, so it
 * never lags. `demo` says where one draws itself first, to show how it goes.
 */
export function useCreatures({ svgRef, lineRef, penRef, demo, onBorn }) {
  const [creatures, setCreatures] = useState([]);
  const [strokes, setStrokes] = useState([]);
  const line = useRef(null);
  const waiting = useRef(0);
  const demoFrame = useRef(0);
  const nextId = useRef(0);

  const showLine = useCallback(
    () => lineRef.current?.setAttribute("d", line.current ? strokePath(line.current) : ""),
    [lineRef],
  );

  const bringToLife = useCallback(
    (drawn, isDemo) => {
      const id = nextId.current;
      nextId.current += 1;
      setCreatures((now) => [...now, { id, strokes: drawn, color: COLORS[id % COLORS.length] }].slice(-MOST));
      setStrokes([]);
      if (!isDemo) onBorn(drawn);
    },
    [onBorn],
  );

  const stopDemo = useCallback(() => {
    if (!demoFrame.current) return;
    cancelAnimationFrame(demoFrame.current);
    demoFrame.current = 0;
    line.current = null;
    showLine();
  }, [showLine]);

  useEffect(() => {
    const { width, height } = svgRef.current.getBoundingClientRect();
    const whole = demoStroke({ x: width * demo.x, y: height * demo.y, size: demo.size });
    const pen = penRef.current;
    if (prefersReducedMotion()) {
      bringToLife([whole], true);
      return undefined;
    }
    const begin = performance.now() + DEMO_WAIT;
    const draw = (time) => {
      const k = Math.min(1, Math.max(0, (time - begin) / DEMO_TIME));
      const reached = k * (whole.length / 2 - 1);
      const last = Math.floor(reached);
      const rest = reached - last;
      const from = last * 2;
      const at = [0, 1].map(
        (axis) => whole[from + axis] + ((whole[from + 2 + axis] ?? whole[from + axis]) - whole[from + axis]) * rest,
      );
      line.current = [...whole.slice(0, from + 2), ...at];
      if (k > 0) showLine();
      if (pen) pen.style.translate = `${at[0]}px ${at[1]}px`;
      if (k < 1) {
        demoFrame.current = requestAnimationFrame(draw);
        return;
      }
      demoFrame.current = 0;
      line.current = null;
      showLine();
      bringToLife([whole], true);
    };
    demoFrame.current = requestAnimationFrame(draw);
    return stopDemo;
  }, [svgRef, penRef, demo, showLine, bringToLife, stopDemo]);

  useEffect(() => () => clearTimeout(waiting.current), []);

  const pointAt = ({ clientX, clientY }) => {
    const { left, top } = svgRef.current.getBoundingClientRect();
    return [Math.round(clientX - left), Math.round(clientY - top)];
  };

  const wakeSoon = (drawn) => {
    waiting.current = setTimeout(() => bringToLife(drawn), PAUSE);
  };

  const finish = () => {
    if (!line.current || demoFrame.current) return;
    const stroke = line.current;
    line.current = null;
    showLine();
    const isTap = lengthOf(stroke) < SHORTEST;
    if (isTap && !strokes.length) return;
    const all = [...strokes, stroke];
    setStrokes(all);
    wakeSoon(all);
  };

  /** The browser took the finger over, to scroll. */
  const cancel = () => {
    if (!line.current || demoFrame.current) return;
    line.current = null;
    showLine();
    if (strokes.length) wakeSoon(strokes);
  };

  const handlers = {
    onPointerDown: (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      stopDemo();
      clearTimeout(waiting.current);
      event.currentTarget.setPointerCapture(event.pointerId);
      line.current = pointAt(event);
      showLine();
    },
    onPointerMove: ({ nativeEvent }) => {
      if (!line.current || demoFrame.current) return;
      const steps = nativeEvent.getCoalescedEvents?.() ?? [];
      (steps.length ? steps : [nativeEvent]).forEach((step) => {
        const [x, y] = pointAt(step);
        if (Math.hypot(x - line.current.at(-2), y - line.current.at(-1)) >= SMALLEST_STEP) line.current.push(x, y);
      });
      showLine();
    },
    onPointerUp: finish,
    onPointerCancel: cancel,
  };

  return { creatures, strokes, handlers };
}
