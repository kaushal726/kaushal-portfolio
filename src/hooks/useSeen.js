import { useEffect, useState } from "react";

const WELL_INSIDE = "0px 0px -35% 0px";

/** False until the element first comes well into view, then true for good. `margin` moves the edges it is measured from. */
export function useSeen(ref, margin = WELL_INSIDE) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    }, { rootMargin: margin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, margin]);

  return seen;
}
