import { useState } from "react";
import "../../../styles/work/shared.css";

const apps = ["Guest app", "Events site", "Partner site"];
const looks = [
  { name: "Round", color: "#0c808d", radius: "2em" },
  { name: "Soft corners", color: "#14141a", radius: "0.5em" },
  { name: "Square", color: "#4b949c", radius: "0" },
];

/** One button in the shared library, and three apps that use it. */
const SharedDemo = () => {
  const [look, setLook] = useState(0);
  const { color, radius } = looks[look];

  return (
    <div className="shared" style={{ "--button": color, "--corner": radius }}>
      <div className="shared__library">
        <p>Shared library</p>
        <div role="group" aria-label="Button style">
          {looks.map(({ name, ...style }, index) => (
            <button key={name} type="button" aria-label={name} aria-pressed={index === look} onClick={() => setLook(index)}>
              <i style={{ background: style.color, borderRadius: style.radius }} />
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 300 50" aria-hidden="true">
        {[50, 150, 250].map((x, index) => (
          <g key={x} style={{ "--order": index }}>
            <path d={`M150 0C150 34 ${x} 14 ${x} 50`} />
            <path key={look} className="shared__news" pathLength="1" d={`M150 0C150 34 ${x} 14 ${x} 50`} />
          </g>
        ))}
      </svg>
      <div className="shared__apps">
        {apps.map((name, index) => (
          <div key={name} className="shared__app" style={{ "--order": index }}>
            <span />
            <span />
            <i>Book</i>
            <b>{name}</b>
          </div>
        ))}
      </div>
      <p className="work__says">Pick another button. All three apps get it.</p>
    </div>
  );
};

export default SharedDemo;
