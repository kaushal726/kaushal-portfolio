import { useState } from "react";
import Heading from "../../components/ui/Heading";
import PhoneList from "../../components/ui/PhoneList";
import ToggleGroup from "../../components/ui/ToggleGroup";
import { PLANNED, scalingStages, systemParts } from "../../content/ebillx";

const STAGE_COLORS = ["#fff", "#FFC933", "#8CBBFF", "#93D9DB", "#FFB0C6"];
const names = scalingStages.map(({ name }) => name);

const stageRows = scalingStages.map((stage, index) => ({
  ...stage,
  index,
  title: stage.name,
  headline: stage.title,
  note: stage.title,
  color: STAGE_COLORS[index],
}));

const Stage = ({ status, title, reason, changes }) => (
  <div className="enter">
    <span className={`scaling__status ${status === PLANNED ? "scaling__status--planned" : ""}`}>{status}</span>
    <h3>{title}</h3>
    <p>{reason}</p>
    <ul>
      {changes.map((change) => (
        <li key={change}>{change}</li>
      ))}
    </ul>
  </div>
);

const Parts = ({ current }) => (
  <div className="parts" role="img" aria-label="Parts of the system. Dashed ones are not there yet.">
    {systemParts.map(({ name, from, span }, index) => (
      <div
        key={`${name}-${index}`}
        className={`parts__part ${from <= current ? "" : "parts__part--later"}`}
        style={{ gridColumn: span, background: STAGE_COLORS[from] }}
      >
        {name}
      </div>
    ))}
  </div>
);

const StageSheet = ({ index, headline, ...stage }) => (
  <div className="scaling__text">
    <Parts current={index} />
    <Stage {...stage} title={headline} />
  </div>
);

const ScalingPlan = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section id="scaling" className="panel" style={{ "--tint": "#BDE7C8" }}>
      <Heading>What breaks first</Heading>
      <p className="lead wide-only">
        Every design has a limit. This is where I expect this one to strain, and what I would change, in order.
      </p>
      <PhoneList items={stageRows} limit={3} renderSheet={(stage) => <StageSheet {...stage} />}>
        <ToggleGroup
          className="scaling__stages"
          label="Stage"
          options={names}
          value={names[current]}
          onChange={(name) => setCurrent(names.indexOf(name))}
        />
        <div className="scaling">
          <div className="card scaling__text" aria-live="polite">
            <Stage key={current} {...scalingStages[current]} />
          </div>
          <Parts current={current} />
        </div>
      </PhoneList>
    </section>
  );
};

export default ScalingPlan;
