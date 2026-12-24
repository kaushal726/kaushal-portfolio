import { useEffect, useState } from "react";
import { isPeeking, onScroll } from "../lib/scroller";

const DARK = ".panel--dark, .poster, .poster__stage, .hero:not(.hero--ink), .home-hero, .footer, .ending, .finder, .screen, .is-dark";
const SURFACE = `${DARK}, .panel, .poster__card, .screen__stage`;
const ACROSS = [0.1, 0.5, 0.9]; // where to look, as parts of the element's width
const DOWN = [0.05, 0.95]; // and of its height
const POINTS = ACROSS.flatMap((x) => DOWN.map((y) => ({ x, y })));
const NEARLY_ALL = POINTS.length - 1;
const CHECK_EVERY = 250; // ms, for a page that changes without scrolling
const STEADY_FOR = 160; // ms that it has to stay dark, or light, before that counts
const TOO_FAST = 2; // px per ms. The sections only fly past, so there is nothing to follow

const isDarkAt = (element, x, y) => {
  const behind = document.elementsFromPoint(x, y).find((other) => !element.contains(other));
  return Boolean(behind?.closest(SURFACE)?.matches(DARK));
};

/** True or false once nearly all points agree. Null on the edge of a section. */
const isGroundDark = (element) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  const dark = POINTS.filter(({ x, y }) => isDarkAt(element, left + width * x, top + height * y)).length;
  if (dark >= NEARLY_ALL) return true;
  return dark <= POINTS.length - NEARLY_ALL ? false : null;
};

/**
 * True while what lies behind a fixed element is dark. It stays as it was on the edge of a section and during
 * very fast scrolling, and follows only once the ground has been the same for a moment, so it never flickers.
 */
export function useOnDark(ref) {
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    let seen; // the last answer. Undefined until the first look, which counts at once
    let waiting = 0;
    let last = { y: window.scrollY, time: performance.now() };

    const look = () => {
      if (isPeeking()) return;
      const now = { y: window.scrollY, time: performance.now() };
      const isFast = Math.abs(now.y - last.y) > TOO_FAST * (now.time - last.time);
      last = now;
      const ground = isFast ? null : isGroundDark(ref.current);
      if (ground === seen) return;
      clearTimeout(waiting);
      if (ground !== null) waiting = setTimeout(() => setOnDark(ground), seen === undefined ? 0 : STEADY_FOR);
      seen = ground;
    };

    const stop = onScroll(look);
    const timer = setInterval(look, CHECK_EVERY);
    return () => {
      stop();
      clearInterval(timer);
      clearTimeout(waiting);
    };
  }, [ref]);

  return onDark;
}
