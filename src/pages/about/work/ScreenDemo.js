import { useState } from "react";
import map from "../../../assets/photos/pair-map.webp";
import satellite from "../../../assets/photos/pair-sat.webp";
import Icon from "../../../components/ui/Icon";
import "../../../styles/work/swap.css";

const Search = () => (
  <>
    <Icon name="search" size={20} stroke={3} />
    <span />
  </>
);

const Places = () => [70, 52, 62].map((width) => <span key={width} style={{ width: `${width}%` }} />);

const Map = ({ isNew }) => <img src={isNew ? satellite : map} alt="" />;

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
              <Part isNew={versions[index] % 2 === 0} />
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
