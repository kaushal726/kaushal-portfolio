import { useState } from "react";
import Icon from "../../../components/ui/Icon";
import "../../../styles/work/table.css";

// Places on the floor, in percent of it
const tables = [
  { name: "T1", seats: 2, x: 13, y: 50 },
  { name: "T2", seats: 2, x: 13, y: 81, taken: true },
  { name: "T3", seats: 4, x: 37, y: 47 },
  { name: "T4", seats: 4, x: 37, y: 80 },
  { name: "T5", seats: 6, x: 63, y: 45, taken: true },
  { name: "T6", seats: 6, x: 64, y: 80 },
  { name: "T7", seats: 2, x: 88, y: 47 },
  { name: "T8", seats: 8, x: 88, y: 79 },
];
const MOST = 8;

const smallestFor = (people) =>
  tables.filter(({ seats, taken }) => !taken && seats >= people).sort((a, b) => a.seats - b.seats)[0];

/** Pick how many are coming and it points at a table. Or pick your own. */
const TableDemo = () => {
  const [people, setPeople] = useState(4);
  const [own, setOwn] = useState(null);
  const suggested = smallestFor(people);
  const picked = own ?? suggested;

  const change = (by) => {
    setPeople(Math.min(MOST, Math.max(1, people + by)));
    setOwn(null);
  };

  const says = () => {
    if (picked.seats < people) return `${picked.name} has only ${picked.seats} seats.`;
    return picked === suggested ? `${picked.name} is the best fit for ${people}.` : `${picked.name} is yours. It seats ${picked.seats}.`;
  };

  return (
    <div className="floor">
      <div className="floor__plan">
        <span className="floor__stage">DJ</span>
        <span className="floor__bar">Bar</span>
        {tables.map((table) => (
          <button
            key={table.name}
            type="button"
            className={`floor__table floor__table--${table.seats} ${picked.seats < people ? "is-small" : ""}`}
            style={{ left: `${table.x}%`, top: `${table.y}%` }}
            aria-label={`Table ${table.name}, ${table.seats} seats${table.taken ? ", taken" : ""}`}
            aria-pressed={table === picked}
            disabled={table.taken}
            onClick={() => setOwn(table)}
          >
            {table.name}
          </button>
        ))}
      </div>
      <p className="work__says" aria-live="polite">
        {says()}
      </p>
      <div className="floor__people">
        <button type="button" aria-label="One less" disabled={people === 1} onClick={() => change(-1)}>
          <Icon name="minus" stroke={3} />
        </button>
        <b>{people === 1 ? "Just me" : `${people} people`}</b>
        <button type="button" aria-label="One more" disabled={people === MOST} onClick={() => change(1)}>
          <Icon name="plus" stroke={3} />
        </button>
      </div>
    </div>
  );
};

export default TableDemo;
