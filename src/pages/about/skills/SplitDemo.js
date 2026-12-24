import { useState } from "react";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/skills/split.css";

const PARTS = [
  { name: "Orders", color: "#2f6be8", x: -1, y: -1 },
  { name: "Guests", color: "#0a6672", x: 1, y: -1 },
  { name: "Bills", color: "#6b3fd6", x: -1, y: 1 },
  { name: "Reports", color: "#861b40", x: 1, y: 1 },
];

/** One app that can be pulled apart into four. Change a part, and see what has to ship again. */
const SplitDemo = () => {
  const { isDone } = useSteps(1, 900);
  const [own, setOwn] = useState(null);
  const [versions, setVersions] = useState(PARTS.map(() => 1));
  const apart = own ?? isDone;

  const change = (part) => setVersions(versions.map((version, index) => (!apart || index === part ? version + 1 : version)));

  return (
    <div className="split">
      <div className={`split__app ${apart ? "is-apart" : ""}`}>
        {PARTS.map(({ name, color, x, y }, index) => (
          <button key={name} type="button" onClick={() => change(index)} style={{ background: color, "--x": x, "--y": y }}>
            {name}
            <b key={versions[index]}>v{versions[index]}</b>
          </button>
        ))}
      </div>
      <p className="demo__note">{apart ? "Tap a part. Only that one ships." : "Tap a part. All of it ships again."}</p>
      <button type="button" role="switch" aria-checked={apart} className="demo__switch" onClick={() => setOwn(!apart)}>
        Split it up
        <span />
      </button>
    </div>
  );
};

export default SplitDemo;
