import { useRef, useState } from "react";
import street from "../../../assets/photos/street.webp";
import "../../../styles/work/annotate.css";

const WIDTH = 300;
const HEIGHT = 200;
const THINGS = [
  { name: "Auto", color: "#c21f4e", x: 5, y: 116, width: 73, height: 47 },
  { name: "Car", color: "#0e3c7d", x: 93, y: 121, width: 112, height: 42 },
  { name: "Tree", color: "#1f6b3a", x: 164, y: 2, width: 134, height: 152 },
];
const CLOSE_ENOUGH = 0.3; // how much two boxes must share to be the same thing
const SMALLEST = 12;

const overlap = (a, b) => {
  const width = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
  const height = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
  if (width <= 0 || height <= 0) return 0;
  const shared = width * height;
  return shared / (a.width * a.height + b.width * b.height - shared);
};

const between = (from, to) => ({
  x: Math.min(from.x, to.x),
  y: Math.min(from.y, to.y),
  width: Math.abs(from.x - to.x),
  height: Math.abs(from.y - to.y),
});

/** Draw a box around something in the picture, and it gets its name. */
const AnnotateDemo = () => {
  const pictureRef = useRef(null);
  const startRef = useRef(null);
  const [draft, setDraft] = useState(null);
  const [marks, setMarks] = useState([]);
  const left = THINGS.filter(({ name }) => !marks.some((mark) => mark.name === name));

  const place = ({ clientX, clientY }) => {
    const edges = pictureRef.current.getBoundingClientRect();
    const within = (value, most) => Math.max(0, Math.min(most, value));
    return {
      x: within(((clientX - edges.left) / edges.width) * WIDTH, WIDTH),
      y: within(((clientY - edges.top) / edges.height) * HEIGHT, HEIGHT),
    };
  };

  const begin = (event) => {
    startRef.current = place(event);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const stretch = (event) => startRef.current && setDraft(between(startRef.current, place(event)));

  const finish = () => {
    startRef.current = null;
    setDraft(null);
    if (!draft || draft.width < SMALLEST || draft.height < SMALLEST) return;
    const thing = left.find((one) => overlap(one, draft) > CLOSE_ENOUGH);
    if (thing) setMarks([...marks, { ...thing, ...draft }]);
  };

  return (
    <div className="mark-up">
      <svg
        ref={pictureRef}
        className="mark-up__picture"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="An auto rickshaw, a car and a tree on a street"
        onPointerDown={begin}
        onPointerMove={stretch}
        onPointerUp={finish}
        onPointerCancel={finish}
      >
        <image href={street} width={WIDTH} height={HEIGHT} />
        {marks.map(({ name, color, x, y, width, height }) => (
          <g key={name} className="mark-up__box" style={{ color }}>
            <rect x={x} y={y} width={width} height={height} rx="4" />
            <path d={`M${x} ${y + height}h${name.length * 7 + 14}v17h-${name.length * 7 + 14}z`} />
            <text x={x + 7} y={y + height + 13}>
              {name}
            </text>
          </g>
        ))}
        {draft && <rect className="mark-up__draft" {...draft} rx="4" />}
      </svg>
      <p className="work__says" aria-live="polite">
        {left.length ? "Drag a box around something." : "All three are labelled."}
      </p>
      <button type="button" className="work__button" onClick={() => setMarks(left.length ? [...marks, left[0]] : [])}>
        {left.length ? "Draw one for me" : "Start again"}
      </button>
    </div>
  );
};

export default AnnotateDemo;
