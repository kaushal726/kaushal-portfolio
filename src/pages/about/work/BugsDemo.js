import { useState } from "react";
import "../../../styles/work/bugs.css";

const LINES = [
  { indent: 0, bad: "map.zoom = null", good: "map.zoom = 12" },
  { indent: 1, bad: "if (pin = open)", good: "if (pin === open)" },
  { indent: 1, bad: "layers[layers.length]", good: "layers.at(-1)" },
  { indent: 0, bad: "total + \"1\"", good: "total + 1" },
];

const Bug = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <path d="M8 12l6 5M5 22h8M8 32l6-5M32 12l-6 5M35 22h-8M32 32l-6-5M16 9l-3-5M24 9l3-5" fill="none" stroke="#ff8aa6" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="20" cy="22" rx="9" ry="12" fill="#ff5c84" />
    <path d="M20 11v23" stroke="#14141a" strokeWidth="2.5" />
  </svg>
);

/** Four lines with a bug in each. Tap a line to fix it. */
const BugsDemo = () => {
  const [fixed, setFixed] = useState([]);
  const left = LINES.length - fixed.length;

  return (
    <div className="bugs">
      <div className="bugs__code">
        {LINES.map(({ indent, bad, good }, index) => {
          const isFixed = fixed.includes(index);
          return (
            <button
              key={bad}
              type="button"
              className={isFixed ? "is-fixed" : ""}
              disabled={isFixed}
              onClick={() => setFixed([...fixed, index])}
              style={{ "--indent": indent, "--order": index }}
            >
              <code>{isFixed ? good : bad}</code>
              <Bug />
            </button>
          );
        })}
      </div>
      <p className="work__says" aria-live="polite">
        {left ? `Tap a line to fix it. ${left} to go.` : "All clear."}
      </p>
      <button type="button" className="work__button" onClick={() => setFixed([])} disabled={left > 0}>
        Bring them back
      </button>
    </div>
  );
};

export default BugsDemo;
