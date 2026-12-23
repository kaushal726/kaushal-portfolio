import { useLayoutEffect, useRef } from "react";

/** Gives the element the largest font size, in whole pixels, at which it still fits inside its parent. */
export function useFitText(content, { min, max }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const element = ref.current;
    const box = element.parentElement;

    const fit = () => {
      let low = min;
      let high = max;
      while (low < high) {
        const size = Math.ceil((low + high) / 2);
        element.style.fontSize = `${size}px`;
        const fits = element.scrollHeight <= box.clientHeight && element.scrollWidth <= box.clientWidth;
        if (fits) low = size;
        else high = size - 1;
      }
      element.style.fontSize = `${low}px`;
    };

    const observer = new ResizeObserver(fit);
    observer.observe(box);
    document.fonts?.ready.then(fit);
    fit();
    return () => observer.disconnect();
  }, [content, min, max]);

  return ref;
}
