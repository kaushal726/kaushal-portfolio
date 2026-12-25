export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
// Phones get layouts of their own. Keep in step with the 760px rules in styles/.
/** A finger draws here, so the page keeps the rest of the screen for scrolling. */
export const PHONE_OR_TOUCH = "(max-width: 760px), (hover: none)";
export const PHONE = "(max-width: 760px)";
/** Too narrow for the film of a laptop: the words in it would be too small. Keep in step with styles/career.css. */
export const NARROW = "(max-width: 1099px)";
// Wide and tall enough to pin a section, and the visitor is fine with motion.
export const CAN_PIN =
  "(min-width: 1001px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

export const matches = (query) => window.matchMedia(query).matches;
export const prefersReducedMotion = () => matches(REDUCED_MOTION);
