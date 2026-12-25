import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../lib/media";

const DRAG_STARTS = 6;
const AT_REST = 110;
const TOUCHES = ["touchstart", "touchend", "touchcancel"];
const between = (list, at) => {
  const low = Math.floor(at);
  const high = Math.min(list.length - 1, low + 1);
  return list[low] + (list[high] - list[low]) * (at - low);
};
const middle = ({ offsetLeft, offsetWidth }) => offsetLeft + offsetWidth / 2;

/**
 * A row of slides to swipe, and a strip of their names that moves along with it.
 * Each slide and name gets `--away`: 0 in the middle, 1 when it is one place to the right. The strip can be dragged too.
 * It begins at `start`. `open` changes only once the slides rest: a render in between makes the browser stop them halfway.
 */
export function useReel(count, start = 0) {
  const slidesRef = useRef(null);
  const namesRef = useRef(null);
  const settlingRef = useRef(null); // where the slides go after the strip is let go
  const goalRef = useRef(null); // the slide that was asked for, until it is there
  const [open, setOpen] = useState(start);

  const slideWidth = () => {
    const [first, second] = slidesRef.current.children;
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  };

  const goTo = (index) => {
    goalRef.current = index;
    flushSync(() => setOpen(index));
    slidesRef.current.scrollTo({ left: index * slideWidth(), behavior: prefersReducedMotion() ? "instant" : "smooth" });
  };

  useEffect(() => {
    const slides = slidesRef.current;
    const names = namesRef.current;
    let frame = 0;
    let rest = 0;
    let held = false;

    const place = () => {
      frame = 0;
      const at = Math.min(count - 1, Math.max(0, slides.scrollLeft / slideWidth()));
      [slides, names].forEach((row) =>
        [...(row?.children || [])].forEach((item, index) =>
          item.style.setProperty("--away", Math.max(-1, Math.min(1, index - at)).toFixed(3))
        )
      );
      if (names) names.style.transform = `translateX(${-between([...names.children].map(middle), at)}px)`;
      clearTimeout(rest);
      if (!held) rest = setTimeout(() => settle(at), AT_REST);
      if (settlingRef.current !== null && Math.abs(slides.scrollLeft - settlingRef.current) < 2) snap();
    };
    // Some browsers leave the slides halfway when a finger stops before letting go, or when a film starts to load.
    const settle = (at) => {
      const goal = goalRef.current ?? Math.round(at);
      setOpen(goal);
      if (Math.abs(at - goal) > 0.02) slides.scrollTo({ left: goal * slideWidth(), behavior: "smooth" });
      else goalRef.current = null;
    };
    const snap = () => {
      settlingRef.current = null;
      slides.style.scrollSnapType = "";
    };
    const onScroll = () => {
      frame = frame || requestAnimationFrame(place);
    };
    const onTouch = ({ touches }) => {
      held = touches.length > 0;
      if (held) goalRef.current = null;
      place();
    };
    const observer = new ResizeObserver(place);

    slides.scrollTo({ left: start * slideWidth(), behavior: "instant" });
    observer.observe(slides);
    slides.addEventListener("scroll", onScroll, { passive: true });
    slides.addEventListener("pointerdown", snap);
    TOUCHES.forEach((type) => slides.addEventListener(type, onTouch, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(rest);
      observer.disconnect();
      slides.removeEventListener("scroll", onScroll);
      slides.removeEventListener("pointerdown", snap);
      TOUCHES.forEach((type) => slides.removeEventListener(type, onTouch));
    };
  }, [count, start]);

  const onPointerDown = (event) => {
    const strip = event.currentTarget;
    const slides = slidesRef.current;
    const start = event.clientX;
    const from = slides.scrollLeft;
    const { children } = namesRef.current;
    const nameWidth = (middle(children[count - 1]) - middle(children[0])) / (count - 1);
    let dragging = false;

    const onMove = ({ clientX, pointerId }) => {
      if (!dragging && Math.abs(clientX - start) < DRAG_STARTS) return;
      if (!dragging) {
        dragging = true;
        strip.setPointerCapture(pointerId); // so that letting go does not press a name
        slides.style.scrollSnapType = "none";
        settlingRef.current = null;
        goalRef.current = null;
      }
      slides.scrollLeft = from + ((start - clientX) / nameWidth) * slideWidth();
    };
    const onEnd = () => {
      strip.removeEventListener("pointermove", onMove);
      strip.removeEventListener("pointerup", onEnd);
      strip.removeEventListener("pointercancel", onEnd);
      if (!dragging) return;
      const nearest = Math.round(slides.scrollLeft / slideWidth());
      settlingRef.current = nearest * slideWidth();
      goTo(nearest);
    };

    strip.addEventListener("pointermove", onMove);
    strip.addEventListener("pointerup", onEnd);
    strip.addEventListener("pointercancel", onEnd);
  };

  return { slidesRef, namesRef, open, goTo, onPointerDown };
}
