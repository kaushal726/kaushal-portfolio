import { DRAWING, INKS } from "../../content/guestbook";
import { strokePath } from "../../lib/drawing";

const Drawing = ({ strokes, ink, children }) => (
  <svg className="drawing" viewBox={`0 0 ${DRAWING.width} ${DRAWING.height}`} stroke={INKS[ink]} aria-hidden="true">
    {strokes.map((stroke, index) => (
      <path key={index} d={strokePath(stroke)} pathLength="1" style={{ "--order": index }} />
    ))}
    {children}
  </svg>
);

export default Drawing;
