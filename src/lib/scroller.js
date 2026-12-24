import { prefersReducedMotion } from "./media";

// One loop drives everything that depends on scroll position, so the wheel, the pinned
// section and the hero always move in the same frame.
const WHEEL_SPEED = 7;
const LINE_HEIGHT = 32;
const LONGEST_GLIDE = 1400;
const PEEK_TIME = 1700;

const scrollListeners = new Set();
let frame = 0;
let lastTime = 0;
let lastY = -1;
let lastHeight = -1;
let wheel = null; // { y, target }
let glide = null; // { from, to, start, duration, ease }

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
const clamp = (y) => Math.min(maxScroll(), Math.max(0, y));
const easeInOut = (k) => (k < 0.5 ? 8 * k ** 4 : 1 - (-2 * k + 2) ** 4 / 2);
const thereAndBack = (k) => Math.sin(Math.PI * k) ** 2;
const jump = (y) => window.scrollTo({ top: y, behavior: "instant" });

const stopMoving = () => {
  wheel = null;
  glide = null;
};

const scrollsByItself = (node, deltaY) => {
  for (let el = node; el && el !== document.body; el = el.parentElement) {
    if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) {
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if (deltaY > 0 ? !atEnd : el.scrollTop > 0) return true;
    }
  }
  return false;
};

const onWheel = (event) => {
  if (event.ctrlKey || event.shiftKey || event.defaultPrevented || prefersReducedMotion()) return;
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || scrollsByItself(event.target, event.deltaY)) return;
  event.preventDefault();
  glide = null;
  const unit = event.deltaMode === 1 ? LINE_HEIGHT : event.deltaMode === 2 ? window.innerHeight : 1;
  wheel = wheel || { y: window.scrollY, target: window.scrollY };
  wheel.target = clamp(wheel.target + event.deltaY * unit);
};

const move = (time, seconds) => {
  if (glide) {
    const k = Math.min(1, (time - glide.start) / glide.duration);
    jump(glide.from + (glide.to - glide.from) * glide.ease(k));
    if (k === 1) glide = null;
  } else if (wheel) {
    wheel.y += (wheel.target - wheel.y) * (1 - Math.exp(-seconds * WHEEL_SPEED));
    const arrived = Math.abs(wheel.target - wheel.y) < 0.4;
    jump(arrived ? wheel.target : wheel.y);
    if (arrived) wheel = null;
  }
};

const loop = (time) => {
  frame = requestAnimationFrame(loop);
  move(time, Math.min(0.033, (time - lastTime) / 1000));
  lastTime = time;
  if (window.scrollY === lastY && window.innerHeight === lastHeight) return;
  lastY = window.scrollY;
  lastHeight = window.innerHeight;
  scrollListeners.forEach((listener) => listener(lastY, lastHeight));
};

export const startScroller = () => {
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("touchstart", stopMoving, { passive: true });
  // Captured, so it runs before a key press that itself starts a glide (Enter on a search result).
  window.addEventListener("keydown", stopMoving, true);
  frame = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(frame);
    stopMoving();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("touchstart", stopMoving);
    window.removeEventListener("keydown", stopMoving, true);
  };
};

/** Calls `listener(scrollY, viewportHeight)` whenever either changes. Returns an unsubscribe function. */
export const onScroll = (listener) => {
  scrollListeners.add(listener);
  listener(window.scrollY, window.innerHeight);
  return () => scrollListeners.delete(listener);
};

export const jumpTo = (y) => {
  stopMoving();
  jump(y);
};

export const glideTo = (y) => {
  const to = clamp(y);
  if (prefersReducedMotion()) {
    jumpTo(to);
    return;
  }
  wheel = null;
  const from = window.scrollY;
  const duration = Math.min(LONGEST_GLIDE, 700 + Math.abs(to - from) * 0.16);
  glide = { from, to, start: performance.now(), duration, ease: easeInOut };
};

/** Moves the page down by `distance` and back to where it was. */
export const peek = (distance) => {
  const from = window.scrollY;
  glide = { from, to: clamp(from + distance), start: performance.now(), duration: PEEK_TIME, ease: thereAndBack };
};

export const isPeeking = () => glide?.ease === thereAndBack;

export const glideToElement = (element) => glideTo(element.getBoundingClientRect().top + window.scrollY);
