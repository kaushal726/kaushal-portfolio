import { useEffect, useState } from "react";
import Icon from "../../../components/ui/Icon";
import "../../../styles/work/offline.css";

const TRAVEL = 900; // as long as the dot's trip in career.css
const DOORS = ["Front door", "Terrace"];

/** Two staff devices that agree on the headcount, with the internet or without it. */
const OfflineDemo = () => {
  const [online, setOnline] = useState(true);
  const [counts, setCounts] = useState([86, 86]);
  const [trips, setTrips] = useState([]); // guests the other door hasn't heard about yet

  useEffect(() => {
    if (!trips.length) return undefined;
    const [{ from }] = trips;
    const timer = setTimeout(() => {
      setCounts((now) => now.map((count, door) => (door === from ? count : count + 1)));
      setTrips((waiting) => waiting.slice(1));
    }, TRAVEL);
    return () => clearTimeout(timer);
  }, [trips]);

  const letIn = (from) => {
    setCounts((now) => now.map((count, door) => (door === from ? count + 1 : count)));
    setTrips((waiting) => [...waiting, { from, id: Date.now() }]);
  };
  const trip = trips[0];

  return (
    <div className={`offline ${online ? "is-online" : "is-offline"}`}>
      <div className="offline__map">
        <svg viewBox="0 0 300 200" aria-hidden="true">
          <path className="offline__up" d="M66 128 Q70 34 150 34 Q230 34 234 128" />
          <path className="offline__across" d="M112 150H188" />
          <path
            className="offline__cloud"
            d="M126 52a17 17 0 0 1 1-34 24 24 0 0 1 45-3 19 19 0 0 1 2 37z"
          />
          <path className="offline__cross" d="M138 22l24 24M162 22l-24 24" />
        </svg>
        {trip && <i key={trip.id} className={`offline__dot offline__dot--${trip.from ? "back" : "there"}`} />}
        {DOORS.map((name, door) => (
          <button key={name} type="button" className="offline__door" onClick={() => letIn(door)}>
            <span>{name}</span>
            <b key={counts[door]}>{counts[door]}</b>
            <em>
              <Icon name="plus" size={18} stroke={3} />
              Guest
            </em>
          </button>
        ))}
      </div>
      <p className="work__says" aria-live="polite">
        {online ? "Let a guest in at either door." : "No internet. Now let someone in."}
      </p>
      <button type="button" className="work__button" onClick={() => setOnline(!online)}>
        {online ? "Cut the internet" : "Bring it back"}
      </button>
    </div>
  );
};

export default OfflineDemo;
