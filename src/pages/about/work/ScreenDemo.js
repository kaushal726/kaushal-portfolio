import { useState } from "react";
import Icon from "../../../components/ui/Icon";
import "../../../styles/work/swap.css";

const Search = () => (
  <>
    <Icon name="search" size={20} stroke={3} />
    <span />
  </>
);

const Places = () => [70, 52, 62].map((width) => <span key={width} style={{ width: `${width}%` }} />);

const Map = () => (
  <svg viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path className="swap__park" d="M118 0h82v58q-46 18-82-8z" />
    <path className="swap__road" d="M-10 128Q60 120 86 78T210 44M58-10Q64 80 130 180M-10 40Q70 50 210 132" />
    <path className="swap__route" pathLength="1" d="M20 126Q62 118 86 78T132 60" />
    <path className="swap__pin" d="M132 60c-14-16-17-22-17-29a17 17 0 0 1 34 0c0 7-3 13-17 29z" />
    <circle cx="132" cy="31" r="6" fill="#fff" />
  </svg>
);

const parts = [
  { name: "Search", look: "search", Part: Search },
  { name: "Places", look: "places", Part: Places },
  { name: "Map", look: "map", Part: Map },
];

/** One page made of three small apps. Tap one and only that one is swapped. */
const ScreenDemo = () => {
  const [versions, setVersions] = useState([1, 1, 1]);
  const [last, setLast] = useState(null);

  const swap = (part) => {
    setVersions((now) => now.map((version, index) => (index === part ? version + 1 : version)));
    setLast(part);
  };

  return (
    <div className="swap">
      <div className="swap__window">
        {parts.map(({ name, look, Part }, index) => (
          <button
            key={name}
            type="button"
            className={`swap__slot swap__slot--${look}`}
            aria-label={`Update ${name}`}
            onClick={() => swap(index)}
          >
            <span key={versions[index]} className={`swap__app ${versions[index] % 2 ? "" : "is-new"} ${versions[index] > 1 ? "is-swapped" : ""}`}>
              <Part />
              <em>v{versions[index]}</em>
            </span>
          </button>
        ))}
      </div>
      <p className="work__says" aria-live="polite">
        {last === null ? "Tap any part to update it." : `${parts[last].name} is on v${versions[last]}. The rest stayed as they were.`}
      </p>
    </div>
  );
};

export default ScreenDemo;
