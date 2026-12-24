import { useRef, useState } from "react";
import Creature from "../../components/illustrations/Creature";
import { useCreatures } from "../../hooks/useCreatures";
import { bodyOf } from "../../lib/creature";
import { strokePath } from "../../lib/drawing";
import { turnEyes } from "../../lib/look";
import { prefersReducedMotion } from "../../lib/media";

const HELLOS = [
  "Oh. Hi!",
  "I have legs now?",
  "Who drew me like this?",
  "Don’t press undo.",
  "Am I a potato?",
  "Tell Kaushal I’m cute.",
];
const OUCHES = ["Hey!", "That tickles.", "Again!", "Wheee"];

const JUMP = [
  { transform: "none", transformOrigin: "50% 50%" },
  { transform: "scale(1.15, 0.8)", offset: 0.18 },
  { transform: "translateY(-90px) rotate(200deg) scale(0.95, 1.08)", offset: 0.52 },
  { transform: "translateY(0) rotate(360deg) scale(1.12, 0.84)", offset: 0.84 },
  { transform: "rotate(360deg)", transformOrigin: "50% 50%" },
];

const BigPen = () => (
  <svg viewBox="0 0 60 220" aria-hidden="true">
    <path d="M22 26Q30-4 38 26v14H22z" fill="#14141a" />
    <path d="M17 40h26l7 34H10z" fill="#fff" />
    <path d="M10 74h40v128q0 14-14 14H24q-14 0-14-14z" fill="#14141a" />
    <path d="M19 90v96" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** A place to draw where whatever you draw wakes up. Tap one and it jumps. `demo` is where the first one appears. */
const LivingDrawings = ({ demo, className = "", onBorn }) => {
  const boxRef = useRef(null);
  const svgRef = useRef(null);
  const lineRef = useRef(null);
  const penRef = useRef(null);
  const elements = useRef(new Map());
  const [poked, setPoked] = useState(null); // { id, times }
  const { creatures, strokes, handlers } = useCreatures({ svgRef, lineRef, penRef, demo, onBorn });

  const newest = creatures.at(-1);
  const speaker = creatures.find(({ id }) => id === poked?.id) ?? newest;
  const words =
    speaker && (poked?.id === speaker.id ? OUCHES[poked.times % OUCHES.length] : HELLOS[speaker.id % HELLOS.length]);
  const speakerBody = speaker && bodyOf(speaker.strokes);
  const isOnRight = speaker && speakerBody.x > boxRef.current.clientWidth / 2;

  const poke = (event, id) => {
    event.stopPropagation();
    setPoked({ id, times: poked?.id === id ? poked.times + 1 : 0 });
    if (!prefersReducedMotion()) elements.current.get(id).animate(JUMP, { duration: 750, easing: "ease-in-out" });
  };

  const follow = (event) => {
    const { left, top } = boxRef.current.getBoundingClientRect();
    const pointer = { x: event.clientX - left, y: event.clientY - top };
    creatures.forEach(({ id, strokes: drawn }) => turnEyes(elements.current.get(id), bodyOf(drawn), pointer));
    boxRef.current.classList.add("has-pen");
    penRef.current.style.translate = `${pointer.x}px ${pointer.y}px`;
  };

  return (
    <div
      ref={boxRef}
      className={`living ${className}`}
      onPointerMove={follow}
      onPointerLeave={() => boxRef.current.classList.remove("has-pen")}
    >
      <svg
        ref={svgRef}
        className="living__ground"
        role="img"
        aria-label="Drawing area"
        {...handlers}
        onPointerDown={(event) => {
          setPoked(null);
          handlers.onPointerDown(event);
        }}
      >
        {creatures.map(({ id, strokes: drawn, color }) => (
          <Creature
            key={id}
            ref={(element) => (element ? elements.current.set(id, element) : elements.current.delete(id))}
            strokes={drawn}
            color={color}
            onPointerDown={(event) => poke(event, id)}
          />
        ))}
        <g className="living__lines">
          {strokes.map((stroke) => (
            <path key={strokePath(stroke)} d={strokePath(stroke)} />
          ))}
          <path ref={lineRef} />
        </g>
      </svg>
      {speaker && (
        <p
          key={`${speaker.id}-${poked?.times}`}
          className={`living__says ${isOnRight ? "living__says--left" : ""}`}
          style={{ left: speakerBody.x, top: Math.max(56, speakerBody.top - 14) }}
        >
          {words}
        </p>
      )}
      <div ref={penRef} className="living__pen">
        <BigPen />
      </div>
    </div>
  );
};

export default LivingDrawings;
