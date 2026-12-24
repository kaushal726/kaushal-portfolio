import { useState } from "react";
import Icon from "../../../components/ui/Icon";
import "../../../styles/work/pass.css";

const nights = ["Fri", "Sat", "Sun"];
const names = { Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };

/** A pass with a stub for every night. Each one tears off once. */
const PassDemo = () => {
  const [used, setUsed] = useState([]);
  const [says, setSays] = useState("Tap a night to scan it.");

  const scan = (night) => {
    if (used.includes(night)) {
      setSays(`${names[night]} is already used.`);
      return;
    }
    setUsed([...used, night]);
    setSays(used.length === nights.length - 1 ? "All three nights done. Go and sleep." : `You’re in for ${names[night]}.`);
  };

  return (
    <div className="pass">
      <div className="pass__ticket">
        <div className="pass__main">
          <span>Festival pass</span>
          <b>3 nights</b>
        </div>
        <div className="pass__stubs">
          {nights.map((night) => (
            <button
              key={night}
              type="button"
              className={`pass__stub ${used.includes(night) ? "is-used" : ""}`}
              aria-label={`Scan ${names[night]}`}
              onClick={() => scan(night)}
            >
              {night}
              <Icon name="check" size={26} stroke={3} />
            </button>
          ))}
        </div>
      </div>
      <p className="work__says" aria-live="polite">
        {says}
      </p>
      <button
        type="button"
        className="work__button"
        disabled={!used.length}
        onClick={() => {
          setUsed([]);
          setSays("Tap a night to scan it.");
        }}
      >
        New pass
      </button>
    </div>
  );
};

export default PassDemo;
