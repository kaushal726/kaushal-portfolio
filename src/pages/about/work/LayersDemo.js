import { useState } from "react";
import "../../../styles/work/layers.css";

const layers = [
  {
    name: "Satellite",
    drawing: (
      <>
        <path fill="#7fb285" d="M0 0h200v200H0z" />
        <path fill="#5f9a6b" d="M0 0h84l-22 62-62 20zM140 120l60-22v102h-84z" />
        <path fill="#c9b98a" d="M104 18h52v44h-52zM22 112h50v36H22z" />
        <path fill="#6fb2d8" d="M0 164q56-26 96 4t60 32H0z" />
      </>
    ),
  },
  {
    name: "Roads",
    drawing: (
      <path fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" d="M8 92Q70 104 112 70T192 34M92 8Q82 96 150 192" />
    ),
  },
  {
    name: "Traffic",
    drawing: (
      <>
        <path fill="none" stroke="#1f9d55" strokeWidth="6" strokeLinecap="round" d="M8 92Q48 100 78 90" />
        <path fill="none" stroke="#e0364f" strokeWidth="6" strokeLinecap="round" d="M96 80Q120 62 142 52M96 100Q104 140 126 164" />
        <path fill="none" stroke="#ffc933" strokeWidth="6" strokeLinecap="round" d="M156 47Q176 40 192 34" />
      </>
    ),
  },
  {
    name: "Places",
    drawing: [
      [48, 72, "#7a4be0"],
      [128, 44, "#2f6be8"],
      [146, 132, "#c21f4e"],
    ].map(([x, y, color]) => (
      <g key={x}>
        <path fill={color} d={`M${x} ${y + 22}c-13-15-16-20-16-27a16 16 0 0 1 32 0c0 7-3 12-16 27z`} />
        <circle cx={x} cy={y - 5} r="6" fill="#fff" />
      </g>
    )),
  },
];

/** Four sheets of map data. Pull them apart, press them flat, or take one away. */
const LayersDemo = () => {
  const [hidden, setHidden] = useState([]);
  const [isFlat, setFlat] = useState(false);
  const flip = (name) => setHidden(hidden.includes(name) ? hidden.filter((other) => other !== name) : [...hidden, name]);

  return (
    <div className={`geo ${isFlat ? "is-flat" : ""}`}>
      <div className="geo__space">
        <div className="geo__stack">
          {layers.map(({ name, drawing }, index) => (
            <svg
              key={name}
              viewBox="0 0 200 200"
              className={hidden.includes(name) ? "is-hidden" : ""}
              style={{ "--level": index }}
              aria-hidden="true"
            >
              <rect width="200" height="200" fill="#fff" opacity={isFlat ? 0 : 0.28} />
              {drawing}
            </svg>
          ))}
        </div>
      </div>
      <div className="geo__names" role="group" aria-label="Map layers">
        {layers.map(({ name }) => (
          <button key={name} type="button" aria-pressed={!hidden.includes(name)} onClick={() => flip(name)}>
            {name}
          </button>
        ))}
      </div>
      <button type="button" className="work__button" onClick={() => setFlat(!isFlat)}>
        {isFlat ? "Pull them apart" : "Put them together"}
      </button>
    </div>
  );
};

export default LayersDemo;
