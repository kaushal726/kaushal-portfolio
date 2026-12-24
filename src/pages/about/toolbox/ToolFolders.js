import { useEffect, useRef, useState } from "react";
import { toolbox } from "../../../content/toolbox";
import { useSeen } from "../../../hooks/useSeen";
import { useWidth } from "../../../hooks/useWidth";
import ToolLogo from "./ToolLogo";

const ROOM = 408; // height for the tools that are out
const FOLDERS_TOP = ROOM + 18;
const APP = { width: 96, height: 102, middle: 36 };
const FOLDER = 62;
const IN_FOLDER = 9;
const MINI = 17;
const MINI_ACROSS = 3;

/** Laid out on the page. A small group gets larger apps, so it fills the same room. */
const placeOut = (index, count, width) => {
  const across = count > 4 ? 3 : 2;
  const rows = Math.ceil(count / across);
  const row = Math.floor(index / across);
  const inRow = Math.min(across, count - row * across);
  const scale = Math.max(1, Math.min(width / across / APP.width, ROOM / rows / APP.height));
  const rowHeight = Math.min(ROOM / rows, APP.height * scale * 1.12);
  const top = (ROOM - rows * rowHeight) / 2;
  return {
    x: ((index % across) - (inRow - 1) / 2) * (width / across) + width / 2,
    y: top + row * rowHeight + APP.middle * scale,
    scale,
  };
};

const folderX = (group, width) => FOLDER / 2 + (group * (width - FOLDER)) / (toolbox.length - 1);

/** Put away as a tiny logo in its folder. */
const placeIn = (index, group, width) => ({
  x: folderX(group, width) + ((index % MINI_ACROSS) - 1) * MINI,
  y: FOLDERS_TOP + FOLDER / 2 + ((Math.floor(index / MINI_ACROSS) % MINI_ACROSS) - 1) * MINI,
  scale: 0.42,
});

/** The toolbox on a phone: folders, as on a home screen. Tap one and its tools fly out while the others go back in. */
const ToolFolders = () => {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  const width = useWidth(ref);
  const seen = useSeen(ref);
  const shown = toolbox[open ?? 0];

  useEffect(() => {
    if (seen) setOpen(0);
  }, [seen]);

  return (
    <>
      <div key={shown.title} className="folders__title" aria-live="polite">
        <h3>{shown.title}</h3>
        <p>{shown.text}</p>
      </div>
      <div ref={ref} className="folders" style={{ height: FOLDERS_TOP + FOLDER + 46 }}>
        {toolbox.map(({ title, tools }, group) => (
          <button
            key={title}
            type="button"
            className="folder"
            aria-pressed={group === open}
            style={{ left: folderX(group, width), top: FOLDERS_TOP }}
            onClick={() => setOpen(group)}
          >
            <span className="folder__copies" aria-hidden="true">
              {tools.slice(0, IN_FOLDER).map(({ name, ...logo }) => (
                <ToolLogo key={name} {...logo} />
              ))}
            </span>
            <span className="folder__name">{title}</span>
          </button>
        ))}
        {toolbox.map(({ title, tools }, group) => (
          <ul key={title} aria-label={title} aria-hidden={group !== open}>
            {tools.map(({ name, ...logo }, index) => {
              const isOut = group === open;
              const { x, y, scale } = isOut ? placeOut(index, tools.length, width) : placeIn(index, group, width);
              return (
                <li
                  key={name}
                  className={`app ${isOut ? "is-out" : ""} ${index >= IN_FOLDER ? "is-extra" : ""}`}
                  style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, "--turn": index }}
                >
                  <span>
                    <ToolLogo {...logo} />
                  </span>
                  <b>{name}</b>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </>
  );
};

export default ToolFolders;
