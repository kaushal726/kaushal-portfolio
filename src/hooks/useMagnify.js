import { prefersReducedMotion } from "../lib/media";

const REACH = 150; // px either side of the mouse that still rise
const ITEMS = ".dock__item";

/** Lifts a bar's items like a wave under the mouse: each gets `--near`, 1 right under it and 0 out of reach. */
export function useMagnify(barRef, onChange) {
  const lift = (nearOf) => {
    barRef.current.querySelectorAll(ITEMS).forEach((item) => item.style.setProperty("--near", nearOf(item)));
    onChange();
  };

  return {
    onPointerMove: (event) => {
      if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
      const { left } = barRef.current.getBoundingClientRect();
      barRef.current.classList.add("is-magnified");
      lift((item) => {
        const distance = Math.abs(left + item.offsetLeft + item.offsetWidth / 2 - event.clientX);
        return distance < REACH ? Math.cos((distance / REACH) * (Math.PI / 2)) ** 2 : 0;
      });
    },
    onPointerLeave: () => {
      barRef.current.classList.remove("is-magnified");
      lift(() => 0);
    },
  };
}
