import { useState } from "react";
import "../../../styles/work/detect.css";

// What the model thinks it sees: a box in the picture's own units, and how sure it is
const finds = [
  { name: "Bus", sure: 97, x: 152, y: 62, width: 106, height: 78 },
  { name: "Car", sure: 94, x: 38, y: 118, width: 90, height: 48 },
  { name: "Plate", sure: 82, x: 69, y: 147, width: 28, height: 11 },
  { name: "Sign", sure: 88, x: 264, y: 40, width: 30, height: 32 },
  { name: "Person", sure: 46, x: 6, y: 42, width: 40, height: 72, isWrong: true }, // it's a tree
];

const labelWidth = (name) => name.length * 6.2 + 34;
const labelLeft = (name, x) => Math.min(x - 1.5, 298 - labelWidth(name)); // never past the picture's edge

const Street = () => (
  <g>
    <path fill="#cfe6ff" d="M0 0h300v200H0z" />
    <path fill="#b3cdea" d="M50 24h46v100H50zM100 48h40v76h-40zM214 30h42v94h-42z" />
    <path fill="#565664" d="M0 122h300v78H0z" />
    <path fill="#fff" d="M10 182h40v5H10zM86 182h40v5H86zM162 182h40v5h-40zM238 182h40v5h-40z" />
    <path fill="#7a5637" d="M22 82h9v34h-9z" />
    <circle cx="26" cy="64" r="19" fill="#3f9b62" />
    <path fill="#8a8a98" d="M277 66h4v60h-4z" />
    <circle cx="279" cy="56" r="13" fill="#fff" stroke="#d22f4b" strokeWidth="5" />
    <rect x="155" y="66" width="100" height="62" rx="8" fill="#c21f4e" />
    <path fill="#e8f3ff" d="M162 75h20v20h-20zM186 75h20v20h-20zM210 75h20v20h-20zM234 75h16v20h-16z" />
    <circle cx="177" cy="130" r="9" fill="#14141a" />
    <circle cx="234" cy="130" r="9" fill="#14141a" />
    <path fill="#ffc933" d="M56 122h54l12 16v18H42v-18z" />
    <path fill="#14141a" d="M61 127h44l7 11H54z" />
    <rect x="71" y="149" width="24" height="7" rx="1" fill="#fff" />
    <circle cx="55" cy="157" r="8" fill="#14141a" />
    <circle cx="110" cy="157" r="8" fill="#14141a" />
  </g>
);

/** A street, what a model finds in it, and a slider for how sure it has to be. */
const DetectDemo = () => {
  const [sureness, setSureness] = useState(70);
  const shown = finds.filter(({ sure }) => sure >= sureness);

  const says = () => {
    if (shown.some(({ isWrong }) => isWrong)) return "Now it thinks the tree is a person.";
    if (!shown.length) return "Too strict. It says nothing at all.";
    return `${shown.length} ${shown.length === 1 ? "thing" : "things"} found.`;
  };

  return (
    <div className="detect">
      <svg className="detect__picture" viewBox="0 0 300 200" role="img" aria-label="A street with a bus, a car and a road sign">
        <Street />
        {finds.map(({ name, sure, x, y, width, height, isWrong }, index) => (
          <g
            key={name}
            className={`detect__box ${sure >= sureness ? "is-shown" : ""} ${isWrong ? "is-wrong" : ""}`}
            style={{ "--order": index }}
          >
            <rect x={x} y={y} width={width} height={height} rx="4" />
            <path d={`M${labelLeft(name, x)} ${y - 16}h${labelWidth(name)}v16h-${labelWidth(name)}z`} />
            <text x={labelLeft(name, x) + 5} y={y - 4.5}>
              {name} {sure}%
            </text>
          </g>
        ))}
        <path className="detect__scan" d="M0 0v200" />
      </svg>
      <p className="work__says" aria-live="polite">
        {says()}
      </p>
      <label className="detect__slider">
        <span>
          How sure should it be? <b>{sureness}%</b>
        </span>
        <input
          type="range"
          min="30"
          max="99"
          value={sureness}
          style={{ "--filled": `${((sureness - 30) / 69) * 100}%` }}
          onChange={(event) => setSureness(Number(event.target.value))}
        />
      </label>
    </div>
  );
};

export default DetectDemo;
