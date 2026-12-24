import { useState } from "react";
import "../../../styles/work/board.css";

const COLUMNS = ["To do", "Doing", "Done"];
const DONE = COLUMNS.length - 1;
const TASKS = [
  { name: "Survey" },
  { name: "Checks" },
  { name: "Report" },
];
const AT_FIRST = [1, 0, 0];

/** A small project board. Moving a task on also moves the number above it. */
const BoardDemo = () => {
  const [places, setPlaces] = useState(AT_FIRST);
  const progress = Math.round((places.reduce((sum, place) => sum + place, 0) / (TASKS.length * DONE)) * 100);

  const moveOn = (task) => setPlaces(places.map((place, index) => (index === task ? Math.min(DONE, place + 1) : place)));

  return (
    <div className="board">
      <div className="board__progress">
        <b>{progress}%</b>
        <span>
          <i style={{ transform: `scaleX(${progress / 100})` }} />
        </span>
      </div>
      <div className="board__columns">
        {COLUMNS.map((name, column) => (
          <div key={name}>
            <h4>{name}</h4>
            {TASKS.map(
              (task, index) =>
                places[index] === column && (
                  <button
                    key={task.name}
                    type="button"
                    disabled={column === DONE}
                    onClick={() => moveOn(index)}
                  >
                    {task.name}
                  </button>
                )
            )}
          </div>
        ))}
      </div>
      <p className="work__says" aria-live="polite">
        {progress === 100 ? "Project finished." : "Tap a task to move it on."}
      </p>
      <button type="button" className="work__button" onClick={() => setPlaces(AT_FIRST)} disabled={progress < 100}>
        New project
      </button>
    </div>
  );
};

export default BoardDemo;
