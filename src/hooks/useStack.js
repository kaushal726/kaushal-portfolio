import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/media";
import { onScroll } from "../lib/scroller";

const SHRINK = 0.06;

/** For a pile of sticky cards: each one steps back a little while the next slides over it. The ref goes on their parent. */
export function useStack() {
  const ref = useRef(null);

  useEffect(
    () =>
      onScroll((y, viewport) => {
        if (prefersReducedMotion()) return;
        const cards = [...ref.current.children];
        cards.forEach((card, index) => {
          const next = cards[index + 1];
          if (!next || getComputedStyle(card).position !== "sticky") {
            card.style.transform = "";
            return;
          }
          const covered = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / viewport));
          card.style.transform = covered ? `scale(${1 - covered * SHRINK})` : "";
        });
      }),
    []
  );

  return ref;
}
