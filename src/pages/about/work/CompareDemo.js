import { useState } from "react";
import map from "../../../assets/photos/pair-map.webp";
import satellite from "../../../assets/photos/pair-sat.webp";
import "../../../styles/work/compare.css";

/** The same place as a map and from above, with a handle to pull across. */
const CompareDemo = () => {
  const [at, setAt] = useState(50);

  return (
    <div className="versus">
      <div className="versus__pictures" style={{ "--at": `${at}%` }}>
        <img src={satellite} alt="Kolkata from above, on Mappls" draggable={false} />
        <img className="versus__first" src={map} alt="The same part of Kolkata as a map" draggable={false} />
        <b className="versus__label">Map</b>
        <b className="versus__label versus__label--second">Satellite</b>
        <span className="versus__handle" />
        <input
          type="range"
          min="4"
          max="96"
          value={at}
          aria-label="How much of the map to show"
          onChange={(event) => setAt(Number(event.target.value))}
        />
      </div>
      <p className="work__says">Pull the handle across.</p>
    </div>
  );
};

export default CompareDemo;
