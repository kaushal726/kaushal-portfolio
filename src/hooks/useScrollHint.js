import { useEffect } from "react";
import { peek } from "../lib/scroller";
import { prefersReducedMotion } from "../lib/media";

const WAIT = 4000; // ms of nothing happening before each hint
const MOST_HINTS = 3;
const SHOWN = 0.2; // of the screen's height
const OWN_SCROLL = ["wheel", "touchmove", "keydown"];

let knowsToScroll = false; // stays true until the site is opened again

/** While `ready` and nobody scrolls, the page slides up a little and settles back, to show there is more below. */
export function useScrollHint(ready) {
  useEffect(() => {
    if (!ready || knowsToScroll || prefersReducedMotion()) return undefined;
    let hints = 0;
    const timer = setInterval(() => {
      if (document.hidden || window.scrollY > 0) return;
      peek(window.innerHeight * SHOWN);
      hints += 1;
      if (hints === MOST_HINTS) clearInterval(timer);
    }, WAIT);
    const stop = () => clearInterval(timer);
    const learn = () => {
      knowsToScroll = true;
      stop();
    };
    OWN_SCROLL.forEach((name) => window.addEventListener(name, learn, { passive: true }));
    window.addEventListener("pointerdown", stop);
    return () => {
      stop();
      OWN_SCROLL.forEach((name) => window.removeEventListener(name, learn));
      window.removeEventListener("pointerdown", stop);
    };
  }, [ready]);
}
