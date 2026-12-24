import { useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/media";

const TAP = 6; // moved less than this: a tap, which throws the card to the side
const THROW_DISTANCE = 120;
const FLICK = { speed: 0.5, distance: 30, pause: 80 }; // px per ms, px, ms held still before letting go
const REACH = 1.08; // how far a thrown card flies, in card widths
const LEAN = 0.03; // degrees for each px sideways
const FLY_OUT = { duration: 260, easing: "cubic-bezier(.3,.6,.5,1)", fill: "forwards" };
const SLIDE_BACK = { duration: 460, easing: "cubic-bezier(.23,1,.32,1)" };

const placeAt = (x, y) => `translate(${x}px, ${y}px) rotate(${x * LEAN}deg)`;

/**
 * A pile of cards. The top one can be thrown in any direction and goes to the bottom; `pick` brings any card to
 * the top. `order` lists the cards from top to bottom. The pile gets `--pull`, 0 to 1, as the top card is pulled away.
 */
export function usePile(count) {
  const ref = useRef(null);
  const drag = useRef(null);
  const flying = useRef(false);
  const [order, setOrder] = useState(() => Array.from({ length: count }, (_, index) => index));
  const [top] = order;

  const setPull = (pull) => ref.current.style.setProperty("--pull", pull);

  const fly = async (index, x, y, nextOrder) => {
    const card = ref.current.children[index];
    const still = prefersReducedMotion();
    const away = placeAt(x, y);
    let flight;
    if (!still) {
      flying.current = true;
      flight = card.animate({ transform: away }, FLY_OUT);
      await flight.finished;
      flying.current = false;
      if (!ref.current) return; // the page was left meanwhile
    }
    card.style.transform = "";
    setPull(0);
    setOrder(nextOrder);
    if (still) return;
    card.animate([{ transform: away, offset: 0 }, { offset: 1 }], SLIDE_BACK);
    flight.cancel();
  };

  const throwTop = (x, y) => {
    const reach = ref.current.children[top].offsetWidth * REACH;
    const length = Math.hypot(x, y);
    setPull(1);
    fly(top, (x / length) * reach, (y / length) * reach, [...order.slice(1), top]);
  };

  const pick = (index) => {
    if (index === top || flying.current) return;
    const reach = ref.current.children[index].offsetWidth * REACH;
    fly(index, reach, 0, [index, ...order.filter((other) => other !== index)]);
  };

  const letGo = () => {
    const held = drag.current;
    drag.current = null;
    ref.current.classList.remove("is-held");
    return held;
  };

  const putBack = () => {
    ref.current.children[top].style.transform = "";
    setPull(0);
  };

  const dragHandlers = {
    onPointerDown: (event) => {
      if (event.button !== 0 || flying.current) return;
      drag.current = { startX: event.clientX, startY: event.clientY, x: 0, y: 0, speed: 0, time: event.timeStamp };
      event.currentTarget.setPointerCapture(event.pointerId);
      ref.current.classList.add("is-held");
    },
    onPointerMove: (event) => {
      if (!drag.current) return;
      const { startX, startY, x: lastX, y: lastY, time } = drag.current;
      const x = event.clientX - startX;
      const y = event.clientY - startY;
      const speed = Math.hypot(x - lastX, y - lastY) / Math.max(1, event.timeStamp - time);
      drag.current = { startX, startY, x, y, speed, time: event.timeStamp };
      event.currentTarget.style.transform = placeAt(x, y);
      setPull(Math.min(1, Math.hypot(x, y) / (event.currentTarget.offsetWidth / 2)));
    },
    onPointerUp: (event) => {
      if (!drag.current) return;
      const { x, y, speed, time } = letGo();
      const distance = Math.hypot(x, y);
      const flicked =
        speed > FLICK.speed && distance > FLICK.distance && event.timeStamp - time < FLICK.pause;
      if (distance < TAP) throwTop(1, 0);
      else if (distance > THROW_DISTANCE || flicked) throwTop(x, y);
      else putBack();
    },
    onPointerCancel: () => {
      if (!drag.current) return;
      letGo();
      putBack();
    },
  };

  return { ref, order, top, pick, dragHandlers };
}
