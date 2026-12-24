import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/media";

const SHORTEST = 450; // ms
const LONGEST = 1900;
const MS_PER_UNIT = 1.5;
const LOOK_AHEAD = 1; // to know which way the line points

const easeInOut = (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
const degrees = (radians) => (radians * 180) / Math.PI;

/**
 * Moves an SVG group along a main line and its sidings to `stop`: { at, siding } where `at` is a length on the main line.
 * `railsRef` goes on a group that holds the main path first, then one path for each siding, marked with data-siding.
 */
export function useTrain(stop) {
  const railsRef = useRef(null);
  const trainRef = useRef(null);
  const place = useRef({ at: stop.at, siding: null, along: 0 });

  useEffect(() => {
    const train = trainRef.current;
    const rails = [...railsRef.current.querySelectorAll("path")];
    const railOf = (siding) => (siding ? rails.find((rail) => rail.dataset.siding === siding) : rails[0]);
    const now = place.current;
    const goal = stop.siding ? railOf(stop.siding).getTotalLength() : 0;
    const legs = [];

    if (now.siding && now.siding !== stop.siding) legs.push({ siding: now.siding, from: now.along, to: 0, at: now.at });
    if (now.siding !== stop.siding || !stop.siding) legs.push({ siding: null, from: now.at, to: stop.at });
    if (stop.siding) legs.push({ siding: stop.siding, from: now.siding === stop.siding ? now.along : 0, to: goal, at: stop.at });

    const lengthOf = ({ from, to }) => Math.abs(to - from);
    const total = legs.reduce((sum, leg) => sum + lengthOf(leg), 0);
    const duration = prefersReducedMotion() ? 0 : Math.min(LONGEST, Math.max(SHORTEST, total * MS_PER_UNIT));
    let frame = 0;
    let start;

    const draw = (gone) => {
      let left = gone;
      const leg = legs.find((one) => {
        if (left <= lengthOf(one)) return true;
        left -= lengthOf(one);
        return false;
      }) || legs[legs.length - 1];
      const along = leg.from + Math.sign(leg.to - leg.from) * Math.min(left, lengthOf(leg));
      const rail = railOf(leg.siding);
      const { x, y } = rail.getPointAtLength(along);
      const before = rail.getPointAtLength(Math.max(0, along - LOOK_AHEAD));
      const after = rail.getPointAtLength(along + LOOK_AHEAD);
      const angle = degrees(Math.atan2(after.y - before.y, after.x - before.x));
      train.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
      place.current = leg.siding ? { siding: leg.siding, along, at: leg.at } : { siding: null, along: 0, at: along };
    };

    const run = (time) => {
      start = start ?? time;
      const k = duration ? Math.min(1, (time - start) / duration) : 1;
      draw(total * easeInOut(k));
      if (k < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [stop]);

  return { railsRef, trainRef };
}
