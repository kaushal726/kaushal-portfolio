import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/media";

const DRAG_START = 6; // less than this is a click
const DRAG_DISTANCE = 50; // how far a mouse drag must go to change the slide
const SETTLE_TIME = 600; // snapping stays off until the glide after a drag is over

const stepOf = ({ children }) => (children.length > 1 ? children[1].offsetLeft - children[0].offsetLeft : 1);

/**
 * A row of slides that scrolls natively, so a finger moves it directly and it snaps by itself.
 * Adds what the browser doesn't do: the current index, going to a slide, and dragging with a mouse.
 * The row also gets `--at`, its exact position in slides (1.5 is halfway from the second to the third),
 * so styles can move with the finger. `start` is the slide it opens on.
 */
export function useSlider(count, start = 0) {
  const ref = useRef(null);
  const drag = useRef(null);
  const [current, setCurrent] = useState(start);
  const last = count - 1;

  useLayoutEffect(() => {
    const row = ref.current;
    row.scrollLeft = start * stepOf(row);
  }, [start]);

  useEffect(() => {
    const row = ref.current;
    const update = () => {
      row.style.setProperty("--at", row.scrollLeft / stepOf(row));
      const atEnd = row.scrollLeft >= row.scrollWidth - row.clientWidth - 2;
      setCurrent(atEnd ? last : Math.min(last, Math.round(row.scrollLeft / stepOf(row))));
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    return () => row.removeEventListener("scroll", update);
  }, [last]);

  const goTo = useCallback((index) => {
    const row = ref.current;
    row.scrollTo({ left: index * stepOf(row), behavior: prefersReducedMotion() ? "instant" : "smooth" });
  }, []);

  const endDrag = (event) => {
    if (!drag.current) return;
    const { x, index, moved } = drag.current;
    const distance = x - event.clientX;
    drag.current = null;
    if (!moved) return;
    goTo(Math.abs(distance) < DRAG_DISTANCE ? index : Math.min(last, Math.max(0, index + Math.sign(distance))));
    const row = ref.current;
    setTimeout(() => row.classList.remove("is-dragging"), SETTLE_TIME);
  };

  const dragHandlers = {
    onPointerDown: (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag.current = { x: event.clientX, left: ref.current.scrollLeft, index: current, moved: false };
    },
    onPointerMove: (event) => {
      if (!drag.current) return;
      const distance = drag.current.x - event.clientX;
      if (!drag.current.moved) {
        if (event.buttons === 0) drag.current = null;
        if (Math.abs(distance) < DRAG_START || !drag.current) return;
        // Taken over only now, so a plain click still reaches a link on the slide.
        drag.current.moved = true;
        ref.current.classList.add("is-dragging");
        ref.current.setPointerCapture(event.pointerId);
      }
      ref.current.scrollLeft = drag.current.left + distance;
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };

  return {
    ref,
    current,
    goTo,
    previous: () => goTo(current === 0 ? last : current - 1),
    next: () => goTo(current === last ? 0 : current + 1),
    dragHandlers,
  };
}
