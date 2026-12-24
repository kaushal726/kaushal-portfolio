import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/media";

const APART = 0.66; // of a card's width, between two cards
const TURN = 6; // degrees for each place away from the middle
const SHRINK = 0.08;
const FADE = 2; // a card is gone by the far side, and clear again half a place before it
const STIFFNESS = 150;
const DAMPING = 23;
const LONGEST_FRAME = 0.032; // seconds
const DRAG_START = 6; // px; less is a click
const THROW = 0.16; // seconds of its speed that a throw still travels
const MOST_AT_ONCE = 2; // cards
const WHEEL_REST = 80; // ms
const WHEEL_TAIL = 3; // px; a trackpad keeps sending tiny ones long after the finger has gone

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

/**
 * A hand of cards without an end, that turns with the finger, the mouse or a trackpad. After the last card comes the
 * first: a card that leaves on one side has faded away by then, and returns on the other. One loop places every
 * card, so nothing on it is ever a frame behind. The ref goes on the parent of the cards; the last child of each card
 * is its shade.
 */
export function useFan(count) {
  const ref = useRef(null);
  const drag = useRef(null);
  const motion = useRef({ at: 0, speed: 0, goal: 0, free: true, frame: 0, time: 0 });
  const [current, setCurrent] = useState(0);

  // `at` and `goal` count on for ever. These turn such a position into a card, and find the shortest way to one.
  const cardAt = useCallback((position) => ((Math.round(position) % count) + count) % count, [count]);
  const shortest = useCallback((offset) => offset - count * Math.round(offset / count), [count]);

  const place = useCallback(() => {
    const { at } = motion.current;
    const front = cardAt(at);
    const half = count / 2;
    [...ref.current.children].forEach((card, index) => {
      const offset = shortest(index - at);
      const away = Math.abs(offset);
      card.style.transform = `translate3d(${offset * APART * 100}%, 0, 0) rotate(${offset * TURN}deg) scale(${1 - away * SHRINK})`;
      card.style.zIndex = count - Math.abs(shortest(index - front));
      card.style.opacity = Math.min(1, (half - away) * FADE);
      card.lastElementChild.style.opacity = away / half;
    });
    setCurrent(front);
  }, [count, cardAt, shortest]);

  const wake = useCallback(() => {
    const now = motion.current;
    if (now.frame) return;
    now.time = 0;
    const step = (time) => {
      const seconds = now.time ? Math.min(LONGEST_FRAME, (time - now.time) / 1000) : 0;
      now.time = time;
      if (now.free) {
        now.speed += ((now.goal - now.at) * STIFFNESS - now.speed * DAMPING) * seconds;
        now.at += now.speed * seconds;
      }
      const resting = now.free && Math.abs(now.goal - now.at) < 0.001 && Math.abs(now.speed) < 0.01;
      if (resting || prefersReducedMotion()) {
        if (now.free) now.at = now.goal;
        now.speed = 0;
        now.frame = 0;
      } else {
        now.frame = requestAnimationFrame(step);
      }
      place();
    };
    now.frame = requestAnimationFrame(step);
  }, [place]);

  const settleOn = useCallback(
    (goal) => {
      Object.assign(motion.current, { goal, free: true });
      wake();
    },
    [wake]
  );

  const goTo = useCallback(
    (index) => {
      const from = Math.round(motion.current.at);
      settleOn(from + shortest(index - from));
    },
    [settleOn, shortest]
  );

  /** Brings a card to the front. True if it already was there. */
  const pick = useCallback(
    (index) => {
      if (index === cardAt(motion.current.at)) return true;
      goTo(index);
      return false;
    },
    [goTo, cardAt]
  );

  const stepWidth = () => ref.current.firstElementChild.offsetWidth * APART;

  useEffect(() => {
    const fan = ref.current;
    const now = motion.current;
    let rest;
    place();

    const onWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault(); // or the browser goes back a page
      if (Math.abs(event.deltaX) < WHEEL_TAIL) return;
      now.free = false;
      now.at += event.deltaX / (fan.firstElementChild.offsetWidth * APART);
      now.speed = 0;
      wake();
      clearTimeout(rest);
      rest = setTimeout(() => settleOn(Math.round(now.at)), WHEEL_REST);
    };
    fan.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(rest);
      cancelAnimationFrame(now.frame);
      now.frame = 0;
      fan.removeEventListener("wheel", onWheel);
    };
  }, [place, wake, settleOn]);

  const letGo = () => {
    const held = drag.current;
    if (!held) return;
    drag.current = null;
    if (!held.moved) return;
    const { at, speed } = motion.current;
    const thrown = clamp(at + speed * THROW, held.at - MOST_AT_ONCE, held.at + MOST_AT_ONCE);
    settleOn(Math.round(thrown));
  };

  const dragHandlers = {
    onPointerDown: (event) => {
      if (event.button) return;
      drag.current = { x: event.clientX, lastX: event.clientX, time: event.timeStamp, at: motion.current.at, moved: false };
    },
    onPointerMove: (event) => {
      const held = drag.current;
      if (!held) return;
      const now = motion.current;
      if (!held.moved) {
        if (event.buttons === 0) drag.current = null;
        if (!drag.current || Math.abs(event.clientX - held.x) < DRAG_START) return;
        // Taken over only now, so a plain click still reaches the card.
        Object.assign(held, { moved: true, x: event.clientX, at: now.at });
        event.currentTarget.setPointerCapture(event.pointerId);
        now.free = false;
        now.speed = 0;
        wake();
      }
      const width = stepWidth();
      now.at = held.at + (held.x - event.clientX) / width;
      const seconds = Math.max(0.001, (event.timeStamp - held.time) / 1000);
      now.speed = now.speed * 0.5 + ((held.lastX - event.clientX) / width / seconds) * 0.5;
      Object.assign(held, { lastX: event.clientX, time: event.timeStamp });
    },
    onPointerUp: letGo,
    onPointerCancel: letGo,
  };

  return {
    ref,
    current,
    goTo,
    pick,
    previous: () => settleOn(motion.current.goal - 1),
    next: () => settleOn(motion.current.goal + 1),
    dragHandlers,
  };
}
