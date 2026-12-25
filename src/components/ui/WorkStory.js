import Marked from "./Marked";
import "../../styles/workStory.css";

const PARTS = [
  { key: "problem", label: "Problem" },
  { key: "decision", label: "Decision" },
  { key: "failure", label: "If it fails" },
];

/** What a piece of work was about: a few lines, or for the big ones the problem, the decision and what happens when it fails. */
const WorkStory = ({ text, story }) => {
  if (!story) {
    return (
      <p>
        <Marked>{text}</Marked>
      </p>
    );
  }
  return (
    <dl className="work-story">
      {PARTS.map(({ key, label }) => (
        <div key={key}>
          <dt>{label}</dt>
          <dd>
            <Marked>{story[key]}</Marked>
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default WorkStory;
