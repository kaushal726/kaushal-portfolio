import { useRef } from "react";
import { DRAWING, MAX_POINTS, MAX_STROKES } from "../../content/guestbook";
import { countPoints, strokePath } from "../../lib/drawing";
import Drawing from "./Drawing";

const SMALLEST_STEP = 3; // shorter moves are skipped, which keeps a drawing small

// One line that turns into a cat, drawn again and again until someone starts
const EXAMPLE =
  "M96 176C80 120 86 70 104 40l26 30q34-10 68 0l26-30c16 30 24 80 10 124-20 26-118 28-138 12M140 108v8M188 108v8M156 136h16l-8 8zM164 144q-10 14-24 4M164 144q10 14 24 4M234 164c60 20 110 0 104-48-4-26-34-24-34-4";

const clamp = (value, most) => Math.round(Math.min(most, Math.max(0, value)));

/** Draws with a finger, a pen or the mouse. The line being drawn skips React, so it never lags behind. */
const DrawingPad = ({ strokes, ink, onStroke, disabled }) => {
  const padRef = useRef(null);
  const lineRef = useRef(null);
  const points = useRef(null);

  const pointAt = ({ clientX, clientY }) => {
    const { left, top, width, height } = padRef.current.getBoundingClientRect();
    return [
      clamp(((clientX - left) / width) * DRAWING.width, DRAWING.width),
      clamp(((clientY - top) / height) * DRAWING.height, DRAWING.height),
    ];
  };

  const showLine = () => lineRef.current.setAttribute("d", points.current ? strokePath(points.current) : "");

  const start = (event) => {
    const isFull = strokes.length >= MAX_STROKES || countPoints(strokes) >= MAX_POINTS;
    if (disabled || isFull || points.current || event.button !== 0) return;
    event.preventDefault();
    padRef.current.setPointerCapture(event.pointerId);
    points.current = pointAt(event);
    showLine();
  };

  const move = ({ nativeEvent }) => {
    if (!points.current) return;
    const steps = nativeEvent.getCoalescedEvents?.() ?? [];
    (steps.length ? steps : [nativeEvent]).forEach((step) => {
      const [x, y] = pointAt(step);
      const line = points.current;
      const isTooShort = Math.hypot(x - line.at(-2), y - line.at(-1)) < SMALLEST_STEP;
      if (isTooShort || countPoints([...strokes, line]) >= MAX_POINTS) return;
      line.push(x, y);
    });
    showLine();
  };

  const finish = () => {
    if (!points.current) return;
    onStroke(points.current);
    points.current = null;
    showLine();
  };

  return (
    <div
      ref={padRef}
      className="pad"
      role="img"
      aria-label="Drawing area"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={finish}
      onPointerCancel={finish}
    >
      {!strokes.length && (
        <span className="pad__hint">
          <svg viewBox="0 0 440 220" aria-hidden="true">
            <path d={EXAMPLE} pathLength="1" />
          </svg>
          Draw here
        </span>
      )}
      <Drawing strokes={strokes} ink={ink}>
        <path ref={lineRef} />
      </Drawing>
    </div>
  );
};

export default DrawingPad;
