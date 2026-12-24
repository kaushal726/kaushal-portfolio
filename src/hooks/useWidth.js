import { useLayoutEffect, useState } from "react";

/** The inner width of an element, kept up to date. 0 until it has been measured. */
export function useWidth(ref) {
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const measure = () => setWidth(ref.current.clientWidth);
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return width;
}
