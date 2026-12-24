import Rocket from "../../../components/illustrations/Rocket";
import Icon from "../../../components/ui/Icon";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/skills/release.css";

const STAGES = ["Build", "Test", "Deploy", "Live"];

/** A release goes through its stages, then takes off. */
const ReleaseDemo = () => {
  const { step, isDone, play } = useSteps(STAGES.length, 620);

  return (
    <div className="release">
      <ol className="release__stages">
        {STAGES.map((name, index) => (
          <li key={name} className={index < step ? "is-done" : index === step ? "is-running" : ""}>
            <span>{index < step && <Icon name="check" size={18} stroke={3} />}</span>
            {name}
          </li>
        ))}
        <li className="release__again">
          <button type="button" className="demo__button" onClick={play} disabled={!isDone}>
            Ship again
          </button>
        </li>
      </ol>
      <div className={`release__sky ${isDone ? "is-flying" : ""}`}>
        <Rocket />
      </div>
    </div>
  );
};

export default ReleaseDemo;
