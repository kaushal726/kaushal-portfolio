import { useState } from "react";
import Icon from "../../../components/ui/Icon";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/skills/look.css";

const COLORS = { ink: "#14141a", peacock: "#0c808d", blue: "#2f6be8", berry: "#861b40" };
// What it tries on by itself, until someone takes over
const LOOKS = [
  { round: 0, size: 17, color: "ink" },
  { round: 14, size: 21, color: "blue" },
  { round: 32, size: 25, color: "peacock" },
];
const SLIDERS = [
  { name: "Corners", key: "round", min: 0, max: 32 },
  { name: "Size", key: "size", min: 15, max: 27 },
];

/** A button to restyle, live. */
const ButtonDemo = () => {
  const { step } = useSteps(LOOKS.length - 1, 800);
  const [own, setOwn] = useState(null);
  const [added, setAdded] = useState(false);
  const look = own ?? LOOKS[step];
  const change = (part) => setOwn({ ...look, ...part });

  return (
    <div className="look">
      <div className="look__preview">
        <button
          type="button"
          aria-pressed={added}
          onClick={() => setAdded(!added)}
          style={{ background: COLORS[look.color], borderRadius: look.round, fontSize: look.size }}
        >
          <Icon name={added ? "check" : "plus"} size={look.size + 3} />
          {added ? "Added" : "Add to cart"}
        </button>
      </div>
      <div className="look__controls">
        {SLIDERS.map(({ name, key, min, max }) => (
          <label key={key}>
            {name}
            <input
              type="range"
              min={min}
              max={max}
              value={look[key]}
              onChange={(event) => change({ [key]: Number(event.target.value) })}
            />
          </label>
        ))}
        <div className="look__colors" role="group" aria-label="Colour">
          {Object.entries(COLORS).map(([name, color]) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              aria-pressed={name === look.color}
              style={{ background: color }}
              onClick={() => change({ color: name })}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ButtonDemo;
