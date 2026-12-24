import { useState } from "react";
import "../../../styles/work/refactor.css";

// A drawing of a file: how far each line is indented, how long it is, and which repeated block it belongs to
const lines = [
  [0, 52], [1, 60, "a"], [2, 44, "a"], [2, 56, "a"],
  [0, 40], [1, 60, "a"], [2, 44, "a"], [2, 56, "a"],
  [0, 64], [1, 38, "b"], [2, 50, "b"],
  [0, 46], [1, 60, "a"], [2, 44, "a"], [2, 56, "a"],
  [1, 38, "b"], [2, 50, "b"], [0, 30],
];
const isRepeat = ([indent, width, block], index) =>
  Boolean(block) && lines.slice(0, index).some(([i, w, b]) => b === block && i === indent && w === width);

/** A file with the same blocks written again and again, and the same file without them. */
const RefactorDemo = () => {
  const [isClean, setClean] = useState(false);

  return (
    <div className={`refactor ${isClean ? "is-clean" : ""}`}>
      <div className="refactor__file">
        <p>
          <span className="is-out">−1,061</span>
          <span className="is-in">+723</span>
        </p>
        {lines.map((line, index) => {
          const [indent, width, block] = line;
          return (
            <i
              key={index}
              className={`${block ? `block-${block}` : ""} ${isRepeat(line, index) ? "is-repeat" : ""}`}
              style={{ "--indent": indent, "--width": `${width}%`, "--order": index }}
            />
          );
        })}
      </div>
      <p className="work__says" aria-live="polite">
        {isClean ? "Written once, used everywhere." : "The coloured blocks are the same code, pasted again."}
      </p>
      <button type="button" className="work__button" onClick={() => setClean(!isClean)}>
        {isClean ? "Show the mess again" : "Clean it up"}
      </button>
    </div>
  );
};

export default RefactorDemo;
