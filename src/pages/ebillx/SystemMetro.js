import { useEffect, useRef } from "react";
import { useSeen } from "../../hooks/useSeen";
import { useTrain } from "../../hooks/useTrain";
import { HEIGHT, layerNames, linePieces, mainLine, places, WIDTH } from "./metroPlan";

const FIRST_RIDE = "12 modules"; // where the train goes by itself once someone is watching

const percent = (value, whole) => `${(value / whole) * 100}%`;

/** The system as a metro map. The train goes to the stop you pick, along the line. */
const SystemMetro = ({ stops, open, onOpen }) => {
  const ref = useRef(null);
  const seen = useSeen(ref);
  const current = stops[open];
  const { railsRef, trainRef } = useTrain(places[current.name]);

  useEffect(() => {
    if (seen) onOpen(stops.findIndex(({ name }) => name === FIRST_RIDE));
  }, [seen, stops, onOpen]);

  const layers = layerNames.map((place, layer) => ({ ...place, ...stops.find((stop) => stop.layer === layer) }));

  return (
    <div ref={ref} className="metro">
      <div className="metro__map">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
          {stops.map(({ name, color }) => (
            <path key={name} d={places[name].siding} className="metro__siding" stroke={color} />
          ))}
          {linePieces.map((piece, layer) => (
            <path key={piece} d={piece} className="metro__line" stroke={layers[layer].color} />
          ))}
          <g ref={railsRef} className="metro__rails">
            <path d={mainLine} />
            {stops
              .filter(({ name }) => places[name].siding)
              .map(({ name }) => (
                <path key={name} d={places[name].siding} data-siding={places[name].siding} />
              ))}
          </g>
          {layers.map(({ x, y, align, layerTitle, color }) => (
            <text key={layerTitle} x={x} y={y} textAnchor={align} fill={color}>
              {layerTitle}
            </text>
          ))}
        </svg>
        {stops.map(({ name, color }, index) => (
          <button
            key={name}
            type="button"
            className={`metro__stop metro__stop--${places[name].label}`}
            style={{ left: percent(places[name].x, WIDTH), top: percent(places[name].y, HEIGHT), "--line": color }}
            aria-pressed={index === open}
            onClick={() => onOpen(index)}
          >
            <span>{name}</span>
          </button>
        ))}
        <svg className="metro__above" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
          <g ref={trainRef}>
            <rect x="-34" y="-15" width="68" height="30" rx="13" fill="#d3354a" stroke="#14141a" strokeWidth="5" />
            <path d="M-20-4h11M-3-4H8M14-4h7" stroke="#fff" strokeWidth="8" />
          </g>
        </svg>
      </div>
      <div className="metro__board" style={{ "--line": current.color }} aria-live="polite">
        <h3 key={current.name} className="swap">
          {current.name}
        </h3>
        <p key={current.detail} className="swap">
          {current.detail}
        </p>
      </div>
    </div>
  );
};

export default SystemMetro;
