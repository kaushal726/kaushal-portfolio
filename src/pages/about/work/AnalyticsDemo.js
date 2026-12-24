import { useState } from "react";
import "../../../styles/work/analytics.css";

const HOURS = ["6 pm", "7 pm", "8 pm", "9 pm", "10 pm", "11 pm", "12 am", "1 am"];
const MEASURES = [
  { name: "Guests", values: [12, 30, 58, 96, 140, 128, 74, 26], show: (value) => value },
  { name: "Sales", values: [4, 11, 29, 47, 88, 96, 61, 18], show: (value) => `₹${value},000` },
];
const WIDTH = 300;
const HEIGHT = 130;
const EDGE = 16; // half the slider's thumb, so the dot and the finger line up

const pointsOf = (values) => {
  const most = Math.max(...values);
  return values.map((value, index) => [
    EDGE + (index / (values.length - 1)) * (WIDTH - 2 * EDGE),
    HEIGHT - 12 - (value / most) * (HEIGHT - 34),
  ]);
};

const curve = (points) =>
  points.reduce((path, [x, y], index) => {
    if (!index) return `M${x} ${y}`;
    const [lastX, lastY] = points[index - 1];
    const middle = (lastX + x) / 2;
    return `${path}C${middle} ${lastY} ${middle} ${y} ${x} ${y}`;
  }, "");

/** One night at a venue. Slide along the line to read any hour. */
const AnalyticsDemo = () => {
  const [measure, setMeasure] = useState(0);
  const [hour, setHour] = useState(4);
  const { name, values, show } = MEASURES[measure];
  const points = pointsOf(values);
  const line = curve(points);
  const [x, y] = points[hour];
  const isPeak = values[hour] === Math.max(...values);

  return (
    <div className="night">
      <div className="night__card">
        <div className="night__top">
          <p>
            <b>{show(values[hour])}</b>
            {name}, {HOURS[hour]}
          </p>
          <div role="group" aria-label="What to show">
            {MEASURES.map((other, index) => (
              <button key={other.name} type="button" aria-pressed={index === measure} onClick={() => setMeasure(index)}>
                {other.name}
              </button>
            ))}
          </div>
        </div>
        <div className="night__chart">
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
            <g key={name}>
              <path className="night__under" d={`${line}V${HEIGHT}H${EDGE}z`} />
              <path className="night__line" d={line} pathLength="1" />
            </g>
            <g className="night__dot" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <path d={`M0 0V${HEIGHT}`} />
              <circle r="8" />
            </g>
          </svg>
          <input
            type="range"
            min="0"
            max={HOURS.length - 1}
            value={hour}
            aria-label="Hour"
            aria-valuetext={HOURS[hour]}
            onChange={(event) => setHour(Number(event.target.value))}
          />
        </div>
      </div>
      <p className="work__says">{isPeak ? "That’s the busiest hour of the night." : "Slide along the line."}</p>
    </div>
  );
};

export default AnalyticsDemo;
