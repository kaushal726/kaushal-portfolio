import { useState } from "react";
import "../../../styles/work/compare.css";

const Land = () => (
  <>
    <path fill="#cfe8b9" d="M0 0h300v210H0z" />
    <path fill="#7fc3ea" d="M0 150c60-26 100 18 160 4s90-34 140-20v76H0z" />
  </>
);

const Before = () => (
  <svg viewBox="0 0 300 210" aria-hidden="true">
    <Land />
    {[[34, 40], [72, 84], [120, 34], [168, 78], [214, 38], [262, 74], [110, 108], [30, 106]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="15" fill="#4f9a58" />
    ))}
    <path d="M0 62c80 22 150-18 300 4" fill="none" stroke="#c9ad7c" strokeWidth="7" />
  </svg>
);

const After = () => (
  <svg viewBox="0 0 300 210" aria-hidden="true">
    <Land />
    <path d="M0 62c80 22 150-18 300 4M150 60v110" fill="none" stroke="#4a4a56" strokeWidth="17" />
    <path d="M0 62c80 22 150-18 300 4M150 60v110" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="9 8" />
    {[[18, 14, 44, 32, "#fff"], [76, 20, 34, 38, "#ffd35c"], [184, 8, 40, 36, "#fff"], [236, 12, 46, 36, "#f2557c"], [22, 92, 54, 34, "#a9c4ff"], [90, 92, 42, 34, "#fff"], [174, 84, 36, 36, "#fff"], [222, 88, 54, 30, "#ffd35c"]].map(
      ([x, y, width, height, color]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx="5" fill={color} />
      )
    )}
    <circle cx="66" cy="70" r="7" fill="#4f9a58" />
  </svg>
);

/** The same place at two times, with a handle to pull across. */
const CompareDemo = () => {
  const [at, setAt] = useState(50);

  return (
    <div className="versus">
      <div className="versus__pictures" style={{ "--at": `${at}%` }}>
        <After />
        <div className="versus__before">
          <Before />
        </div>
        <b className="versus__label">Before</b>
        <b className="versus__label versus__label--after">After</b>
        <span className="versus__handle" />
        <input
          type="range"
          min="4"
          max="96"
          value={at}
          aria-label="How much of the older picture to show"
          onChange={(event) => setAt(Number(event.target.value))}
        />
      </div>
      <p className="work__says">Pull the handle across.</p>
    </div>
  );
};

export default CompareDemo;
