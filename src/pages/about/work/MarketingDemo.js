import { useState } from "react";
import Icon from "../../../components/ui/Icon";
import "../../../styles/work/marketing.css";

const PEOPLE = ["A", "R", "S", "K", "M", "P", "N", "V", "J", "D", "T", "L"];
const GROUPS = [
  { name: "New here", who: [0, 4, 9] },
  { name: "Regulars", who: [1, 2, 6, 7, 10] },
  { name: "Not seen lately", who: [3, 5, 8, 11] },
];

/** Pick who should hear from the venue, and the message goes to them and nobody else. */
const MarketingDemo = () => {
  const [group, setGroup] = useState(1);
  const [sent, setSent] = useState(false);
  const { who } = GROUPS[group];

  const choose = (index) => {
    setGroup(index);
    setSent(false);
  };

  return (
    <div className="reach">
      <div className="reach__groups" role="group" aria-label="Who gets it">
        {GROUPS.map(({ name }, index) => (
          <button key={name} type="button" aria-pressed={index === group} onClick={() => choose(index)}>
            {name}
          </button>
        ))}
      </div>
      <div className={`reach__people ${sent ? "is-sent" : ""}`} aria-hidden="true">
        {PEOPLE.map((letter, person) => (
          <span key={letter} className={who.includes(person) ? "is-in" : ""} style={{ "--order": who.indexOf(person) }}>
            {letter}
            <i>
              <Icon name="mail" size={15} stroke={2.4} />
            </i>
          </span>
        ))}
      </div>
      <p className="work__says" aria-live="polite">
        {sent ? `Sent to ${who.length}. Nobody else was bothered.` : `${who.length} people are in this group.`}
      </p>
      <button type="button" className="work__button" onClick={() => setSent(true)} disabled={sent}>
        Send them an offer
      </button>
    </div>
  );
};

export default MarketingDemo;
