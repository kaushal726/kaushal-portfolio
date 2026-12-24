import Icon from "../../../components/ui/Icon";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/work/queries.css";

const GUESTS = 40;
const PACE = 90;
const ONE_TRIP = 4; // steps until the single query is back

const Lane = ({ name, loaded, queries, isDone }) => (
  <div className={`queries__lane ${isDone ? "is-done" : ""}`}>
    <p>
      {name}
      <b>
        {queries} {queries === 1 ? "query" : "queries"}
      </b>
    </p>
    <div className="queries__guests">
      {Array.from({ length: GUESTS }, (_, index) => (
        <i key={index} className={index < loaded ? "is-loaded" : ""} />
      ))}
    </div>
  </div>
);

/** The same guest list loaded twice: with a query for each guest, and with one for all of them. */
const QueriesDemo = () => {
  const { step, isDone, play } = useSteps(GUESTS, PACE);
  const isBack = step >= ONE_TRIP;

  return (
    <div className="queries">
      <Lane name="Before" loaded={step} queries={step} isDone={isDone} />
      <Lane name="After" loaded={isBack ? GUESTS : 0} queries={step ? 1 : 0} isDone={isBack} />
      <p className="work__says" aria-live="polite">
        {isDone ? `Same ${GUESTS} guests, ${GUESTS - 1} fewer trips.` : "Loading the same guest list."}
      </p>
      <button type="button" className="work__button" disabled={!isDone} onClick={play}>
        <Icon name="loop" size={20} /> Load again
      </button>
    </div>
  );
};

export default QueriesDemo;
