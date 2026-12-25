import { useEffect } from "react";
import { glideToElement } from "../lib/scroller";

const PAUSE = 900; // long enough to read the name
const TAKES_OVER = ["wheel", "touchstart", "pointerdown", "keydown"];

/** When `enabled`, the page moves on to `targetRef` by itself after a moment, unless the visitor does something first. */
export function useGlidePast(targetRef, enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const stop = () => {
      clearTimeout(timer);
      TAKES_OVER.forEach((name) => window.removeEventListener(name, stop));
    };
    const timer = setTimeout(() => {
      stop();
      if (window.scrollY === 0) glideToElement(targetRef.current);
    }, PAUSE);
    TAKES_OVER.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    return stop;
  }, [targetRef, enabled]);
}
