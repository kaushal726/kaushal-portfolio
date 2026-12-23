import { forwardRef } from "react";
import { PAPERS } from "../../content/guestbook";
import Drawing from "./Drawing";

const MOST_TILT = 2.5; // degrees

/** Every note leans its own way, and always the same way. */
const tiltOf = (id) => {
  const sum = [...id].reduce((total, letter) => (total * 31 + letter.charCodeAt(0)) % 1000, 7);
  return (sum / 1000) * MOST_TILT * 2 - MOST_TILT;
};

const StickyNote = forwardRef(({ note, tag, className = "", ...rest }, ref) => (
  <article
    ref={ref}
    className={`sticky ${className}`}
    style={{ background: PAPERS[note.paper], rotate: `${tiltOf(note.id)}deg` }}
    {...rest}
  >
    {note.strokes.length > 0 && <Drawing strokes={note.strokes} ink={note.ink} />}
    {note.message && <p className="sticky__message">{note.message}</p>}
    <p className="sticky__name">{note.name}</p>
    {tag && <p className="sticky__tag">{tag}</p>}
  </article>
));

export default StickyNote;
