import { useMemo, useRef, useState } from "react";
import { toolbox } from "../../../content/toolbox";
import { useSeen } from "../../../hooks/useSeen";
import { useWidth } from "../../../hooks/useWidth";
import { honeycomb } from "./honeycomb";
import ToolLogo from "./ToolLogo";

const LENS = 200; // how far around the cursor the logos swell
const tools = toolbox.flatMap((group, index) => group.tools.map((tool) => ({ ...tool, group: index })));

const at = ({ x, y, scale = 1 }, turn) => ({ "--x": `${x}px`, "--y": `${y}px`, "--scale": scale, "--turn": turn % 12 });

/** Every tool as a bubble. The dark ones are the groups: press one and its tools come forward. */
const ToolBubbles = () => {
  const [picked, setPicked] = useState(null);
  const fieldRef = useRef(null);
  const listRef = useRef(null);
  const width = useWidth(fieldRef);
  const seen = useSeen(fieldRef);
  const { size, height, groups, places } = useMemo(
    () => honeycomb(tools, toolbox.length, picked, width || 1000),
    [picked, width]
  );

  const pick = (group) => setPicked(group === picked ? null : group);

  const swell = ({ clientX, clientY }) => {
    const box = fieldRef.current.getBoundingClientRect();
    const x = clientX - box.left - box.width / 2;
    const y = clientY - box.top - box.height / 2;
    [...listRef.current.children].forEach((bubble, index) => {
      const near = Math.max(0, 1 - Math.hypot(places[index].x - x, places[index].y - y) / LENS);
      bubble.style.setProperty("--near", near.toFixed(3));
    });
  };
  const settle = () => [...listRef.current.children].forEach((bubble) => bubble.style.setProperty("--near", 0));

  return (
    <>
      <p className="lead kit__lead" aria-live="polite">
        {picked === null ? "Press a dark one and its tools come forward." : `${toolbox[picked].text}.`}
      </p>
      <div
        ref={fieldRef}
        className={`kit__field ${seen ? "is-in" : ""}`}
        style={{ height, "--size": `${size}px` }}
        onPointerMove={swell}
        onPointerLeave={settle}
      >
        {toolbox.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            className="bubble bubble--group"
            aria-pressed={index === picked}
            style={at(groups[index], index)}
            onClick={() => pick(index)}
          >
            <span>
              <b>{title}</b>
              {index === picked && <small>Show all</small>}
            </span>
          </button>
        ))}
        <ul ref={listRef}>
          {tools.map(({ name, group, ...logo }, index) => (
            <li
              key={name}
              className={`bubble ${group === picked ? "is-picked" : ""} ${places[index].isSmall ? "is-small" : ""}`}
              style={at(places[index], index)}
              onClick={() => pick(group)}
            >
              <span>
                <ToolLogo {...logo} />
                <b>{name}</b>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ToolBubbles;
