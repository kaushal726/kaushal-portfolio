import { useState } from "react";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/skills/sync.css";

const PADS = 9;
const DRAWING = [0, 2, 6, 7, 8]; // a face, drawn on the first screen until someone takes over
const SCREENS = ["First screen", "Second screen"];

/** Two screens. Whatever is tapped on one lights up on the other. */
const SyncDemo = () => {
  const { step } = useSteps(DRAWING.length, 420);
  const [own, setOwn] = useState(null);
  const { lit, from, sent } = own ?? { lit: DRAWING.slice(0, step), from: 0, sent: step };

  const tap = (pad, screen) =>
    setOwn({
      lit: lit.includes(pad) ? lit.filter((other) => other !== pad) : [...lit, pad],
      from: screen,
      sent: sent + 1,
    });

  return (
    <div className="sync">
      <div className="sync__screens">
        {SCREENS.map((name, screen) => (
          <div key={name} className={`sync__screen ${screen === from ? "" : "is-following"}`} role="group" aria-label={name}>
            {Array.from({ length: PADS }, (_, pad) => (
              <button
                key={pad}
                type="button"
                aria-label={`Light ${pad + 1}`}
                aria-pressed={lit.includes(pad)}
                onClick={() => tap(pad, screen)}
              />
            ))}
          </div>
        ))}
        {sent > 0 && <span key={sent} className={`sync__signal ${from ? "is-back" : ""}`} />}
      </div>
      <p className="demo__note">Tap either one.</p>
    </div>
  );
};

export default SyncDemo;
