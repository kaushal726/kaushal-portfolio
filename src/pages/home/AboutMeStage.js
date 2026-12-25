import AboutMeCard from "./AboutMeCard";
import MainWork from "./MainWork";

/** The picture beside the steps: a card, or the main pieces of work. Only the active one shows. */
const AboutMeStage = ({ steps, active }) => (
  <div className="me__show">
    <div className="me__stage" data-reveal>
      {steps.map((step, index) => (
        <div
          key={step.title}
          className={`me__pane ${index === active ? "me__pane--on" : ""} ${step.card ? "" : "me__pane--work"}`}
          aria-hidden={index !== active}
        >
          {step.card ? <AboutMeCard step={step} /> : <MainWork playing={index === active} />}
        </div>
      ))}
    </div>
  </div>
);

export default AboutMeStage;
