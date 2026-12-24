import { forwardRef } from "react";
import { bodyOf, isShape } from "../../lib/creature";
import { strokePath } from "../../lib/drawing";

const INK = "#14141a";

const Leg = ({ x, body, side }) => (
  <path
    className="creature__leg"
    d={`M${x} ${body.y}V${body.floor + body.size * 1.5}h${side * body.size * 0.8}`}
    fill="none"
    stroke={INK}
    strokeWidth="7"
  />
);

const Face = ({ x, y, size }) => (
  <>
    <g className="creature__eyes">
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${x + side * size * 1.12} ${y})`}>
          <circle r={size} fill="#fff" stroke={INK} strokeWidth="3.5" />
          <circle className="creature__pupil" r={size * 0.48} fill={INK} />
        </g>
      ))}
    </g>
    <path
      d={`M${x - size * 0.9} ${y + size * 1.55}q${size * 0.9} ${size * 1.3} ${size * 1.8} 0z`}
      fill={INK}
      stroke={INK}
      strokeWidth="3"
    />
  </>
);

/** Someone's drawing, cut out as a sticker, with legs. It gets eyes and a mouth unless it seems to have its own. */
const Creature = forwardRef(({ strokes, color, ...rest }, ref) => {
  const body = bodyOf(strokes);
  const paths = strokes.map((stroke) => ({ d: strokePath(stroke), filled: isShape(stroke) || strokes.length === 1 }));

  return (
    <g ref={ref} className="creature" strokeLinecap="round" strokeLinejoin="round" {...rest}>
      {paths.map(({ d, filled }) => (
        <path key={d} d={d} fill={filled ? "#fff" : "none"} stroke="#fff" strokeWidth="24" />
      ))}
      <Leg x={body.x - body.legs} body={body} side={-1} />
      <Leg x={body.x + body.legs} body={body} side={1} />
      {paths.map(({ d, filled }) => (
        <path key={d} d={d} fill={filled ? color : "none"} stroke={INK} strokeWidth="7" />
      ))}
      {body.hasFace && <Face {...body} />}
    </g>
  );
});

export default Creature;
