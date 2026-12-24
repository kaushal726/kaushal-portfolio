import { useRef, useState } from "react";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import { skillKeys } from "../../content/skillKeys";
import { useSeen } from "../../hooks/useSeen";
import ButtonDemo from "./skills/ButtonDemo";
import GuessDemo from "./skills/GuessDemo";
import IndexDemo from "./skills/IndexDemo";
import OrderDemo from "./skills/OrderDemo";
import ReleaseDemo from "./skills/ReleaseDemo";
import RequestDemo from "./skills/RequestDemo";
import SplitDemo from "./skills/SplitDemo";
import SyncDemo from "./skills/SyncDemo";
import "../../styles/whatIDo.css";

// What runs on the screen, the light behind it, and the colour its key and words take
const SCREENS = {
  order: { Demo: OrderDemo, stage: "linear-gradient(160deg, #d3eeee, #eef4ea)", color: "#86d6d8" },
  button: { Demo: ButtonDemo, stage: "linear-gradient(160deg, #ffeab0, #fbf3dc)", color: "#ffd35c" },
  request: { Demo: RequestDemo, stage: "linear-gradient(160deg, #e2dbfa, #f3eef5)", color: "#c9b8f8" },
  index: { Demo: IndexDemo, stage: "linear-gradient(160deg, #d5f0dd, #f1f5e8)", color: "#8fdcab" },
  sync: { Demo: SyncDemo, stage: "linear-gradient(160deg, #ffd9e2, #fbefea)", color: "#ffa9bf" },
  split: { Demo: SplitDemo, stage: "linear-gradient(160deg, #d3e2ff, #eef2fa)", color: "#a9c4ff" },
  release: { Demo: ReleaseDemo, stage: "linear-gradient(160deg, #cfeaf8, #eef5f6)", color: "#8fd3f2" },
  guess: { Demo: GuessDemo, stage: "linear-gradient(160deg, #ecd9f8, #f8eff3)", color: "#e0b3f2" },
};

const WhatIDo = () => {
  const [open, setOpen] = useState(0);
  const ref = useRef(null);
  const seen = useSeen(ref); // a demo starts over once someone is there to watch it
  const { demo, title, text, stack } = skillKeys[open];
  const { Demo, stage, color } = SCREENS[demo];

  return (
    <section ref={ref} className="panel panel--sky">
      <Heading>What I do</Heading>
      <p className="lead">Pick one and see it working.</p>
      <div className="what">
        <div className={`keys ${seen ? "is-seen" : ""}`} role="group" aria-label="What I do">
          {skillKeys.map((skill, index) => (
            <button
              key={skill.key}
              type="button"
              className="key"
              aria-pressed={index === open}
              style={{ "--order": index, "--key": SCREENS[skill.demo].color }}
              onClick={() => setOpen(index)}
            >
              <span className="key__icon">
                <Icon name={skill.icon} size={24} />
              </span>
              {skill.key}
            </button>
          ))}
        </div>
        <div className="screen" style={{ "--stage": stage, "--stage-ink": color }}>
          <div className="screen__stage">
            <Demo key={`${demo}-${seen}`} />
          </div>
          <div key={demo} className="screen__words" aria-live="polite">
            <h3>{title}</h3>
            <p>{text}</p>
            <ul aria-label="Built with">
              {stack.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
