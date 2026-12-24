import { useState } from "react";
import Icon from "../../../components/ui/Icon";
import { inIndianDigits } from "../../../lib/money";
import "../../../styles/work/event.css";

const SEATS = 30;
const BOOKED = 26;
const ARRIVED = 24;
const SALES = 68400;

const Create = () => (
  <dl className="event__form">
    {[
      ["Name", "Saturday Live"],
      ["Doors open", "8:00 pm"],
      ["Passes", "Stag, Couple, Table"],
    ].map(([label, value], index) => (
      <div key={label} style={{ "--order": index }}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

const Guests = ({ count, label, look }) => (
  <div className={`event__guests event__guests--${look}`}>
    <p>
      <b>{count}</b> {label}
    </p>
    <div>
      {Array.from({ length: SEATS }, (_, index) => (
        <i key={index} className={index < count ? "is-on" : ""} style={{ "--order": index }}>
          <Icon name="person" size={18} stroke={2.6} />
        </i>
      ))}
    </div>
  </div>
);

const Bill = () => (
  <dl className="event__bill">
    {[
      ["Table T4, 4 guests", "₹3,200"],
      ["Paid in advance", "− ₹1,000"],
      ["To pay", "₹2,200"],
    ].map(([label, value], index) => (
      <div key={label} style={{ "--order": index }}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

const Report = () => (
  <div className="event__report">
    <p>
      <b>₹{inIndianDigits(SALES)}</b> for the night
    </p>
    <div>
      {[38, 62, 100, 84, 46].map((height, index) => (
        <i key={height} style={{ height: `${height}%`, "--order": index }}>
          {index + 8}
        </i>
      ))}
    </div>
  </div>
);

const steps = [
  { name: "Create", icon: "pen", says: "An event is set up with its passes and tables.", next: "Publish it", Screen: Create },
  {
    name: "Book",
    icon: "note",
    says: "Guests book online and the seats fill up.",
    next: "Open the doors",
    Screen: () => <Guests count={BOOKED} label={`of ${SEATS} booked`} look="booked" />,
  },
  {
    name: "Entry",
    icon: "check",
    says: "Staff scan everyone in at the door.",
    next: "Bring the bill",
    Screen: () => <Guests count={ARRIVED} label="are in" look="in" />,
  },
  { name: "Bill", icon: "list", says: "What they paid earlier comes off the bill.", next: "Close the night", Screen: Bill },
  { name: "Report", icon: "database", says: "The venue sees how the night went.", next: "Make another event", Screen: Report },
];

/** One night at a venue, from making the event to the report. */
const EventDemo = () => {
  const [at, setAt] = useState(0);
  const { says, next, Screen } = steps[at];

  return (
    <div className="event">
      <ol className="event__steps" style={{ "--at": at / (steps.length - 1) }}>
        {steps.map(({ name, icon }, index) => (
          <li key={name}>
            <button type="button" className={index <= at ? "is-done" : ""} aria-current={index === at ? "step" : undefined} onClick={() => setAt(index)}>
              <span>
                <Icon name={icon} size={20} stroke={2.6} />
              </span>
              {name}
            </button>
          </li>
        ))}
      </ol>
      <div key={at} className="event__screen">
        <Screen />
      </div>
      <p className="work__says" aria-live="polite">
        {says}
      </p>
      <button type="button" className="work__button" onClick={() => setAt((at + 1) % steps.length)}>
        {next}
      </button>
    </div>
  );
};

export default EventDemo;
