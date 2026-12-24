import { useState } from "react";
import Icon from "../../../components/ui/Icon";
import "../../../styles/work/services.css";

const services = [
  { name: "Search", icon: "search", y: 34 },
  { name: "Places", icon: "home", y: 100 },
  { name: "Routes", icon: "flow", y: 166 },
];

/** Requests going to three services. Switch one off and the other two carry on. */
const ServicesDemo = () => {
  const [off, setOff] = useState([]);
  const flip = (name) => setOff(off.includes(name) ? off.filter((other) => other !== name) : [...off, name]);

  const says = () => {
    if (!off.length) return "Switch one off.";
    if (off.length === services.length) return "Okay, now it’s actually down.";
    return `${off.join(" and ")} ${off.length === 1 ? "is" : "are"} down. The rest still works.`;
  };

  return (
    <div className="services-demo">
      <div className="services-demo__map">
        <svg viewBox="0 0 300 200" aria-hidden="true">
          {services.map(({ name, y }, index) => {
            const line = `M84 100C130 100 120 ${y} 172 ${y}`;
            const isOff = off.includes(name);
            return (
              <g key={name} className={isOff ? "is-off" : ""} style={{ "--order": index }}>
                <path d={line} />
                {!isOff && <path className="services-demo__call" pathLength="1" d={line} />}
              </g>
            );
          })}
        </svg>
        <div className="services-demo__app">
          <span />
          <span />
          <span />
        </div>
        <div className="services-demo__list">
          {services.map(({ name, icon }) => (
            <button key={name} type="button" role="switch" aria-checked={!off.includes(name)} onClick={() => flip(name)}>
              <Icon name={icon} />
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="work__says" aria-live="polite">
        {says()}
      </p>
    </div>
  );
};

export default ServicesDemo;
