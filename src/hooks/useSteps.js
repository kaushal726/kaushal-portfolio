import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../lib/media";

/** Walks from step 0 to `last`, one every `pace` ms: once by itself, and again on every `play`. `plays` counts the replays. */
export function useSteps(last, pace) {
  const [step, setStep] = useState(0);
  const [plays, setPlays] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStep(last);
      return undefined;
    }
    setStep(0);
    const timer = setInterval(() => setStep((current) => Math.min(last, current + 1)), pace);
    const stop = setTimeout(() => clearInterval(timer), pace * (last + 0.5));
    return () => {
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, [plays, last, pace]);

  return { step, plays, isDone: step >= last, play: () => setPlays((count) => count + 1) };
}
