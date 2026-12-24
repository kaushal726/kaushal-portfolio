import { useState } from "react";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/skills/index.css";

const ROWS = 40;
const WANTED = 33;
const EVERY_ROW = Array.from({ length: WANTED + 1 }, (_, row) => row);
const JUMPS = [19, 29, WANTED]; // where an index looks before it is there
const SCAN_PACE = 65;
const JUMP_PACE = 450;

/** Finding one row in a table, by reading every row or by using an index. */
const IndexDemo = () => {
  const [indexed, setIndexed] = useState(false);
  const path = indexed ? JUMPS : EVERY_ROW;
  const { step, isDone } = useSteps(path.length - 1, indexed ? JUMP_PACE : SCAN_PACE);
  const reached = Math.min(step, path.length - 1);
  const looked = path.slice(0, reached + 1);

  return (
    <div className="lookup">
      <div className="lookup__rows" aria-hidden="true">
        {Array.from({ length: ROWS }, (_, row) => (
          <i key={row} className={looked.includes(row) ? (row === WANTED ? "is-found" : "is-read") : ""} />
        ))}
      </div>
      <p className="demo__note">{isDone ? `Found it. Read ${path.length} rows.` : `Row ${looked[reached] + 1}…`}</p>
      <button
        type="button"
        role="switch"
        aria-checked={indexed}
        className="demo__switch"
        onClick={() => setIndexed(!indexed)}
      >
        Use an index
        <span />
      </button>
    </div>
  );
};

export default IndexDemo;
