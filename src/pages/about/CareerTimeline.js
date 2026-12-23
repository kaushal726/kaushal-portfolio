import { useState } from "react";
import { roles } from "../../content/profile";
import Heading from "../../components/ui/Heading";
import PhoneList from "../../components/ui/PhoneList";

const FIRST_YEAR = 2022;
const YEARS = 5;
const MONTHS = YEARS * 12;
const percent = (months) => `${(months / MONTHS) * 100}%`;

const jobs = roles.map(({ company, title, dates, text, stack, tint }) => ({
  title: company,
  note: title,
  dates,
  icon: "briefcase",
  text,
  stack,
  tint,
}));

const Stack = ({ stack, tint }) => (
  <ul className="job__stack" aria-label="Built with">
    {stack.map((name) => (
      <li key={name} style={{ background: tint }}>
        {name}
      </li>
    ))}
  </ul>
);

const JobSheet = ({ note, dates, text, ...job }) => (
  <>
    <p className="job__title">
      {note}, {dates}
    </p>
    <p className="job__text">{text}</p>
    <Stack {...job} />
  </>
);

const CareerTimeline = () => {
  const [selected, setSelected] = useState(roles.length - 1);
  const role = roles[selected];

  return (
    <section id="jobs" className="panel" style={{ "--tint": "#DCE9FF" }}>
      <Heading>Where I’ve worked</Heading>
      <PhoneList items={jobs} renderSheet={(job) => <JobSheet {...job} />}>
        <div className="timeline">
          <div className="timeline__bars">
            {roles.map(({ company, from, to, color, tint }, index) => (
              <button
                key={company}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                style={{ left: percent(from), width: percent(to - from), "--color": color, "--tint": tint }}
                className="timeline__bar"
              >
                {company}
              </button>
            ))}
          </div>
          <div className="timeline__years" aria-hidden="true">
            {Array.from({ length: YEARS }, (_, index) => (
              <span key={index}>{FIRST_YEAR + index}</span>
            ))}
          </div>
        </div>
        <div className="card job" aria-live="polite">
          <div key={selected} className="job__body swap">
            <div>
              <h3>{role.company}</h3>
              <p className="job__title">
                {role.title}, {role.dates}
              </p>
              <p className="job__text">{role.text}</p>
            </div>
            <Stack {...role} />
          </div>
        </div>
      </PhoneList>
    </section>
  );
};

export default CareerTimeline;
