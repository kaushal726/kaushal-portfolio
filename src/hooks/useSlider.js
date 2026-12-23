import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/media";

const DRAG_DISTANCE = 50; // how far a mouse drag must go to change the slide
const SETTLE_TIME = 600; // snapping stays off until the glide after a drag is over

const stepOf = ({ children }) => (children.length > 1 ? children[1].offsetLeft - children[0].offsetLeft : 1);

/**
 * A row of slides that scrolls natively, so a finger moves it directly and it snaps by itself.
 * Adds what the browser doesn't do: the current index, going to a slide, and dragging with a mouse.
 */
export function useSlider(count) {
  const ref = useRef(null);
  const drag = useRef(null);
  const [current, setCurrent] = useState(0);
  const last = count - 1;

  useEffect(() => {
    const row = ref.current;
    const update = () => {
      const atEnd = row.scrollLeft >= row.scrollWidth - row.clientWidth - 2;
      setCurrent(atEnd ? last : Math.min(last, Math.round(row.scrollLeft / stepOf(row))));
    };
    row.addEventListener("scroll", update, { passive: true });
    return () => row.removeEventListener("scroll", update);
  }, [last]);

  const goTo = useCallback((index) => {
    const row = ref.current;
    row.scrollTo({ left: index * stepOf(row), behavior: prefersReducedMotion() ? "instant" : "smooth" });
  }, []);

  const endDrag = (event) => {
    if (!drag.current) return;
    const { x, index } = drag.current;
    const distance = x - event.clientX;
    drag.current = null;
    goTo(Math.abs(distance) < DRAG_DISTANCE ? index : Math.min(last, Math.max(0, index + Math.sign(distance))));
    const row = ref.current;
    setTimeout(() => row.classList.remove("is-dragging"), SETTLE_TIME);
  };

  const dragHandlers = {
    onPointerDown: (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag.current = { x: event.clientX, left: ref.current.scrollLeft, index: current };
      ref.current.classList.add("is-dragging");
      ref.current.setPointerCapture(event.pointerId);
    },
    onPointerMove: (event) => {
      if (drag.current) ref.current.scrollLeft = drag.current.left + drag.current.x - event.clientX;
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
