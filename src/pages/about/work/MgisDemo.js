import { useState } from "react";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/work/mgis.css";

// The same parts of the screen, before and after: left, top, width and height in percent
const PARTS = [
  { before: [0, 0, 100, 11], after: [5, 7, 56, 14], color: "#fff" },
  { before: [2, 13, 30, 8], after: [5, 80, 18, 13], color: "#ffc933" },
  { before: [34, 13, 30, 8], after: [26, 80, 18, 13], color: "#ffc933" },
  { before: [66, 13, 31, 8], after: [47, 80, 18, 13], color: "#ffc933" },
  { before: [2, 24, 30, 70], after: [84, 7, 11, 16], color: "#fff" },
  { before: [60, 26, 36, 30], after: [84, 27, 11, 16], color: "#fff" },
  { before: [48, 44, 36, 28], after: [84, 47, 11, 16], color: "#fff" },
  { before: [36, 66, 60, 26], after: [84, 67, 11, 16], color: "#fff" },
];
const box = ([left, top, width, height]) => ({ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` });

/** A crowded map screen that tidies itself up, until the map is what you see. */
const MgisDemo = () => {
  const { isDone } = useSteps(1, 1300);
  const [own, setOwn] = useState(null);
  const isNew = own ?? isDone;

  return (
    <div className="mgis">
      <div className={`mgis__screen ${isNew ? "is-new" : ""}`} aria-hidden="true">
        <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
          <path fill="#d9efdc" d="M0 0h300v220H0z" />
          <path fill="#a9d8f5" d="M190 0c-18 40 24 66 8 108s-46 60-30 112h132V0z" />
          <path d="M0 74c70 8 106-20 196-10M58 0c4 82 34 120 22 220M0 168c60-14 98-6 172 6" fill="none" stroke="#fff" strokeWidth="11" />
          <path fill="#c21f4e" d="M104 122c-12-15-17-21-17-29a17 17 0 0 1 34 0c0 8-5 14-17 29z" />
          <circle cx="104" cy="93" r="6" fill="#fff" />
        </svg>
        {PARTS.map(({ before, after, color }, index) => (
          <i key={index} style={{ ...box(isNew ? after : before), "--color": color, "--order": index }} />
        ))}
      </div>
      <p className="work__says">{isNew ? "After. The map gets the room." : "Before. Tools everywhere."}</p>
      <button type="button" className="work__button" onClick={() => setOwn(!isNew)}>
        {isNew ? "Go back" : "Tidy it up"}
      </button>
    </div>
  );
};

export default MgisDemo;
