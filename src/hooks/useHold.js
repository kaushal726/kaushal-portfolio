import { useCallback, useEffect, useState } from "react";
import { prefersReducedMotion } from "../lib/media";

const FORWARD = 340; // ms for each step while held
const BACK = 80; // and on the way back
const KEYS = [" ", "Enter"];

const AT_REST = { step: 0, held: false, letGo: false };

/**
 * A button that has to be held. `step` climbs to `last` while it is down. Let go early and it runs all the way back.
 * A click that comes from neither a finger nor a key (a screen reader's) does the whole run.
 * `reset` makes it ready for another.
 */
export function useHold(last) {
  const [state, setState] = useState(AT_REST);
  const { step, held } = state;
  const done = step === last;

  useEffect(() => {
    if (done || (!held && step === 0)) return undefined;
    const pace = held || prefersReducedMotion() ? FORWARD : BACK;
    const timer = setTimeout(() => setState((now) => ({ ...now, step: now.step + (now.held ? 1 : -1) })), pace);
    return () => clearTimeout(timer);
  }, [step, held, done]);

  const press = () => setState((now) => ({ step: now.step === last ? 0 : now.step, held: true, letGo: false }));
  const release = () => setState((now) => (now.held ? { ...now, held: false, letGo: now.step !== last } : now));

  const reset = useCallback(() => setState(AT_REST), []);

  const holdHandlers = {
    onPointerDown: (event) => {
      if (event.button) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      press();
    },
    onPointerUp: release,
    onPointerCancel: release,
    onKeyDown: (event) => {
      if (!KEYS.includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) press();
    },
    onKeyUp: (event) => KEYS.includes(event.key) && release(),
    onBlur: release,
    onClick: (event) => event.detail === 0 && press(),
    onContextMenu: (event) => event.preventDefault(), // a long press on a phone
  };

  return { ...state, done, reset, holdHandlers };
}
