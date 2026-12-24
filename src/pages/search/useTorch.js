import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/media";

const REACH = { wide: 300, phone: 200 }; // px the light carries
const EASE = 7; // how quickly the torch follows, higher is quicker
const LONGEST_FRAME = 0.05;
const LEAVE_ALONE = 2600; // ms without the pointer before the torch looks around by itself

const smooth = (value) => value * value * (3 - 2 * value);

/**
 * A torch in the room. `spots` is the list of `{ x, y, width, height, state }` in the order of the room's tiles.
 * It follows the pointer, goes to `chosen` (an index, or -1) when the arrow keys are used, and looks around when left alone.
 * Every tile gets `--lit` from 0 to 1. With reduced motion the lights are simply on.
 */
export function useTorch({ roomRef, lightRef, tilesRef, spots, chosen, phone }) {
  const latest = useRef({});
  latest.current = { spots, chosen, phone };

  useEffect(() => {
    const room = roomRef.current;
    const tiles = [...tilesRef.current.children];
    const still = prefersReducedMotion();
    const light = { x: room.clientWidth * 0.5, y: 0 };
    const lit = tiles.map(() => -1);
    let pointer = null;
    let pointedAt = -Infinity;
    let last;
    let frame;

    const aim = (time) => {
      const { spots: now, chosen: index } = latest.current;
      const spot = now[index];
      if (spot) return { x: spot.x + spot.width / 2, y: spot.y + spot.height / 2 };
      if (pointer && time - pointedAt < LEAVE_ALONE) return pointer;
      const seconds = time / 1000;
      return {
        x: room.clientWidth * (0.5 + 0.42 * Math.sin(seconds * 0.55)),
        y: room.clientHeight * (0.5 + 0.4 * Math.sin(seconds * 0.83 + 1)),
      };
    };

    const draw = (time) => {
      if (!still) frame = requestAnimationFrame(draw);
      const seconds = Math.min(LONGEST_FRAME, (time - (last ?? time)) / 1000);
      last = time;
      const to = aim(time);
      const part = 1 - Math.exp(-EASE * seconds);
      light.x += (to.x - light.x) * part;
      light.y += (to.y - light.y) * part;
      lightRef.current.style.transform = `translate3d(${light.x.toFixed(1)}px, ${light.y.toFixed(1)}px, 0)`;

      const reach = latest.current.phone ? REACH.phone : REACH.wide;
      latest.current.spots.forEach((spot, i) => {
        let value = 0;
        if (spot && (still || spot.state !== "idle")) value = 1;
        else if (spot) {
          const away = Math.hypot(spot.x + spot.width / 2 - light.x, spot.y + spot.height / 2 - light.y);
          value = smooth(Math.max(0, Math.min(1, (reach - away) / (reach * 0.32))));
        }
        value = Math.round(value * 50) / 50;
        if (value === lit[i]) return;
        lit[i] = value;
        tiles[i].style.setProperty("--lit", value);
      });
    };

    const follow = ({ clientX, clientY, timeStamp }) => {
      const box = room.getBoundingClientRect();
      pointer = { x: clientX - box.left, y: clientY - box.top };
      pointedAt = timeStamp;
    };
    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", follow);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
    };
  }, [roomRef, lightRef, tilesRef]);
}
