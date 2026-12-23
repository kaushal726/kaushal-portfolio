import { useEffect } from "react";
import { prefersReducedMotion } from "../lib/media";

const EASE = "cubic-bezier(.23,1,.32,1)";
const DURATION = 560;
const WORD_DELAY = 45;

const playIn = (element) => {
  const words = element.querySelectorAll("[data-word]");
  const targets = words.length ? [...words] : [element];
  const from = words.length ? "translateX(20px)" : "translateY(26px)";
  targets.forEach((target, index) =>
    target.animate(
      [
        { opacity: 0, transform: from },
        { opacity: 1, transform: "none" },
      ],
      { duration: DURATION, delay: index * WORD_DELAY, easing: EASE, fill: "backwards" }
    )
  );
};

/** Eases every `data-reveal` element in as it arrives. At rest they are always visible. */
export function useReveal(rootRef, key) {
  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          playIn(entry.target);
        }),
      { rootMargin: "0px 0px -4% 0px" }
    );
    rootRef.current.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [rootRef, key]);
}
