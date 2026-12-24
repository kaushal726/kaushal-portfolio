import { useState } from "react";
import "../../../styles/skills/guess.css";

const START = "My code works";
// What could come next at each turn, and how likely it is out of 100
const TURNS = [
  [["on my laptop", 64], ["today", 25], ["somehow", 11]],
  [["but not", 58], ["and also", 29], ["even", 13]],
  [["in production", 71], ["after lunch", 18], ["on Fridays", 11]],
];

/** A sentence that goes on the way a language model writes: likely next words, and one of them picked. */
const GuessDemo = () => {
  const [picked, setPicked] = useState([]);
  const options = TURNS[picked.length];

  return (
    <div className="guess">
      <p className="guess__line" aria-live="polite">
        {START} {picked.map((words) => (
          <span key={words}>{words} </span>
        ))}
        {options && <i />}
      </p>
      {options ? (
        <div key={picked.length} className="guess__options" role="group" aria-label="What comes next">
          {options.map(([words, chance]) => (
            <button key={words} type="button" onClick={() => setPicked([...picked, words])} style={{ "--chance": `${chance}%` }}>
              {words}
              <b>{chance}%</b>
            </button>
          ))}
        </div>
      ) : (
        <button type="button" className="demo__button" onClick={() => setPicked([])}>
          Write another
        </button>
      )}
      <p className="demo__note">{options ? "Pick the next words." : "A language model writes like this, guess by guess."}</p>
    </div>
  );
};

export default GuessDemo;
