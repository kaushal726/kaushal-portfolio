import { useLayoutEffect, useRef } from "react";

const LONG = 12; // more names than this sit closer together, to stay as tall as the card

/** A hand that taps the air over a button, until someone presses one. */
const TapHand = () => (
  <svg className="tap-hand" viewBox="0 0 32 38" aria-hidden="true">
    <path
      d="M11 21V6.5a3.5 3.5 0 0 1 7 0V16l7.5 1.6a4.5 4.5 0 0 1 3.5 4.9l-.8 6.5A8 8 0 0 1 20.3 36h-3.6a8 8 0 0 1-6.3-3.1L3.7 24.3a3 3 0 0 1 4.5-4z"
      fill="#fff"
      stroke="#14141a"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  </svg>
);

/** Every project of a company by name. The white mark behind the open one joins it to the card beside it. A hand points at the next one until something is pressed. */
const ProjectTabs = ({ builds, open, onOpen, hinting }) => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const menu = ref.current;
    const place = () => {
      const { offsetTop, offsetHeight } = menu.querySelector("[aria-pressed=true]");
      menu.style.setProperty("--top", `${offsetTop}px`);
      menu.style.setProperty("--height", `${offsetHeight}px`);
    };
    const observer = new ResizeObserver(place);
    place();
    observer.observe(menu);
    return () => observer.disconnect();
  }, [open]);

  return (
    <div
      ref={ref}
      className={`poster__menu ${builds.length > LONG ? "poster__menu--long" : ""}`}
      role="group"
      aria-label="Projects"
    >
      <span className="poster__mark" />
      {builds.map(({ short }, index) => (
        <button key={short} type="button" aria-pressed={index === open} onClick={() => onOpen(index)}>
          {short}
          {index === 1 && hinting && <TapHand />}
        </button>
      ))}
    </div>
  );
};

export default ProjectTabs;
