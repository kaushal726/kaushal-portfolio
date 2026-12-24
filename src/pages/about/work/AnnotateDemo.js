import { useRef, useState } from "react";
import "../../../styles/work/annotate.css";

const WIDTH = 300;
const HEIGHT = 210;
const THINGS = [
  { name: "Balloon", color: "#c21f4e", x: 38, y: 16, width: 56, height: 82 },
  { name: "Boat", color: "#0e3c7d", x: 164, y: 98, width: 84, height: 72 },
  { name: "Sun", color: "#7a5600", x: 226, y: 18, width: 46, height: 46 },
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
        aria-label="A balloon, a boat and the sun over the sea"
        onPointerDown={begin}
        onPointerMove={stretch}
        onPointerUp={finish}
        onPointerCancel={finish}
      >
        <path fill="#e4f3fd" d="M0 0h300v210H0z" />
        <path fill="#4aa3d8" d="M0 146c50-12 100 12 150 0s100 12 150 0v64H0z" />
        <circle cx="249" cy="41" r="21" fill="#ffc933" />
        <path fill="#f2557c" d="M66 18c19 0 27 14 27 27 0 15-13 26-21 34H60c-8-8-21-19-21-34 0-13 8-27 27-27z" />
        <path fill="#ffd9e2" d="M66 18c8 0 11 14 11 27 0 15-6 26-8 34h-6c-2-8-8-19-8-34 0-13 3-27 11-27z" />
        <path fill="#7a5637" d="M58 85h16v11H58z" />
        <path fill="#14141a" d="M166 142h80l-14 26h-52z" />
        <path fill="#fff" d="M204 100v38h-32zM210 108v30h27z" />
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
