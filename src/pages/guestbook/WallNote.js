import { useRef } from "react";
import StickyNote from "./StickyNote";

let topLayer = 1; // the note picked up last lies on top

/** A note the mouse can move around the wall. A finger scrolls the page instead. */
const WallNote = ({ note, tag }) => {
  const ref = useRef(null);
  const offset = useRef({ x: 0, y: 0 });
  const grab = useRef(null);

  const pickUp = (event) => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    event.preventDefault();
    ref.current.setPointerCapture(event.pointerId);
    grab.current = { x: event.clientX - offset.current.x, y: event.clientY - offset.current.y };
    topLayer += 1;
    ref.current.style.zIndex = topLayer;
  };

  const drag = (event) => {
    if (!grab.current) return;
    offset.current = { x: event.clientX - grab.current.x, y: event.clientY - grab.current.y };
    ref.current.style.translate = `${offset.current.x}px ${offset.current.y}px`;
  };

  const letGo = () => {
    grab.current = null;
  };

  return (
    <StickyNote
      ref={ref}
      note={note}
      tag={tag}
      className="sticky--loose"
      onPointerDown={pickUp}
      onPointerMove={drag}
      onPointerUp={letGo}
      onPointerCancel={letGo}
    />
  );
};

export default WallNote;
