import AboutMeCard from "./AboutMeCard";

/** The picture beside the steps: one card per step, only the active one showing. */
const AboutMeStage = ({ steps, active }) => (
  <div className="me__show">
    <div className="me__stage" data-reveal>
      {steps.map((step, index) => (
        <div
          key={step.title}
          className={`me__pane ${index === active ? "me__pane--on" : ""}`}
          aria-hidden={index !== active}
          style={{ background: step.stage }}
        >
          <AboutMeCard step={step} />
        </div>
      ))}
    </div>
  </div>
);

export default AboutMeStage;
