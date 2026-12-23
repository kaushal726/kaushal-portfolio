import { useRef } from "react";
import { DRAWING, MAX_POINTS, MAX_STROKES } from "../../content/guestbook";
import { countPoints, strokePath } from "../../lib/drawing";
import Drawing from "./Drawing";

const SMALLEST_STEP = 3; // shorter moves are skipped, which keeps a drawing small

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
      {!strokes.length && <span className="pad__hint">Draw here</span>}
      <Drawing strokes={strokes} ink={ink}>
        <path ref={lineRef} />
      </Drawing>
    </div>
  );
};

export default DrawingPad;
