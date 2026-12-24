import Icon from "../../../components/ui/Icon";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/skills/order.css";

const PLACES = ["Screen", "API", "Database"];
// Where the order is at each step, and what is happening to it
const TRIP = [
  { place: 0, note: "Someone taps the button" },
  { place: 1, note: "The API checks the order" },
  { place: 2, note: "The database keeps it" },
  { place: 1, note: "The answer goes back" },
  { place: 0, note: "Saved, and the screen says so" },
];
const FIRST_ORDER = 1;
const MOST_ROWS = 4;

/** One order travels from the screen to the database and back. */
const OrderDemo = () => {
  const { step, plays, isDone, play } = useSteps(TRIP.length - 1, 620);
  const { place, note } = TRIP[step];
  const saved = FIRST_ORDER + plays + (step >= 2 ? 1 : 0);
  const rows = Math.min(MOST_ROWS, saved);

  return (
    <div className="order">
      <div className="order__places">
        <span className="order__wire" />
        <span className="order__parcel" style={{ "--place": place }} />
        {PLACES.map((name, index) => (
          <div key={name} className={`order__place ${index === place ? "is-busy" : ""}`}>
            <div className="order__box">
              {index === 0 && <Icon name={isDone ? "check" : "cup"} size={34} />}
              {index === 1 && <Icon name="code" size={34} />}
              {index === 2 && (
                <span className="order__rows">
                  {Array.from({ length: rows }, (_, row) => (
                    <i key={`${saved}-${row}`} className={row === rows - 1 ? "is-new" : ""} />
                  ))}
                </span>
              )}
            </div>
            <b>{name}</b>
          </div>
        ))}
      </div>
      <p className="demo__note">{note}</p>
      <button type="button" className="demo__button" onClick={play} disabled={!isDone}>
        Order again
      </button>
    </div>
  );
};

export default OrderDemo;
