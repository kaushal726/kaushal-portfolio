import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/media";

const ROAD_WIDTH = 1200; // of the drawing; its height is the same as on screen
const WHEEL_RADIUS = 7;
const LEG = 640; // ms between two stops
const VISIT = 760; // ms to a card someone points at
const DUSK = { from: 0.72, over: 0.12 }; // where along the road the headlight comes on
const IN_VIEW = { rootMargin: "0px 0px -32% 0px" };

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Height of the road at `x`, both in the drawing's units. The road only ever runs left to right. */
const heightAt = (path, x) => {
  let from = 0;
  let to = path.getTotalLength();
  for (let i = 0; i < 14; i += 1) {
    const middle = (from + to) / 2;
    if (path.getPointAtLength(middle).x < x) from = middle;
    else to = middle;
  }
  return path.getPointAtLength(from).y;
};

/** Moves into the photo in a card, from the start. */
const playScene = (stop) => {
  stop.classList.remove("is-playing");
  stop.getBoundingClientRect(); // lets the browser notice, so the animations start over
  stop.classList.add("is-playing");
};

/**
 * Drives a car along the road once it is in view. Each stop's card drops in as the car gets there.
 * Afterwards `visit(index)` sends the car to any card. Where the road is hidden, cards drop in as they are reached.
 */
export function useRoad() {
  const rootRef = useRef(null);
  const visitRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const path = root.querySelector("path");
    const stops = [...root.querySelectorAll(".stop")];
    const car = { at: 0, driven: 0 };
    let frame = 0;

    const place = (at) => {
      const width = root.clientWidth;
      const x = at * ROAD_WIDTH;
      const y = heightAt(path, x);
      const slope = (heightAt(path, x + 4) - heightAt(path, x - 4)) / ((8 * width) / ROAD_WIDTH);
      car.driven += Math.abs(at - car.at) * width;
      car.at = at;
      Object.entries({
        "--at": at,
        "--car-x": `${at * width}px`,
        "--car-y": `${y}px`,
        "--tilt": `${Math.atan(slope)}rad`,
        "--turn": `${car.driven / WHEEL_RADIUS}rad`,
        "--lamp": Math.min(1, Math.max(0, (at - DUSK.from) / DUSK.over)),
      }).forEach(([name, value]) => root.style.setProperty(name, value));
    };

    const centreOf = (stop) => (stop.offsetLeft + stop.offsetWidth / 2) / root.clientWidth;

    const drive = (to, duration) =>
      new Promise((resolve) => {
        cancelAnimationFrame(frame);
        const from = car.at;
        const start = performance.now();
        root.classList.toggle("is-reversing", to < from);
        const step = (now) => {
          const t = Math.min(1, Math.max(0, (now - start) / duration));
          place(from + (to - from) * ease(t));
          if (t < 1) frame = requestAnimationFrame(step);
          else resolve();
        };
        frame = requestAnimationFrame(step);
      });

    const arrive = (stop) => {
      stop.classList.add("is-here");
      playScene(stop);
    };

    const keepPlace = new ResizeObserver(() => place(car.at));
    keepPlace.observe(root);

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      place(centreOf(stops[stops.length - 1]));
      return () => keepPlace.disconnect();
    }

    root.classList.add("is-waiting");
    const hasRoad = path.getClientRects().length > 0;
    let gone = false;

    const travel = async () => {
      for (const stop of stops) {
        await drive(centreOf(stop), LEG);
        if (gone) return;
        arrive(stop);
      }
      visitRef.current = (index) => {
        drive(centreOf(stops[index]), VISIT);
        playScene(stops[index]);
      };
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (hasRoad) travel();
        else arrive(target);
      });
    }, IN_VIEW);
    (hasRoad ? [root] : stops).forEach((element) => observer.observe(element));

    return () => {
      gone = true;
      visitRef.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      keepPlace.disconnect();
      root.classList.remove("is-waiting");
    };
  }, []);

  return { rootRef, visit: (index) => visitRef.current?.(index) };
}
