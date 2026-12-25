import Icon from "../../../components/ui/Icon";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/work/migration.css";

const TABLES = [
  { name: "D1", seats: 4, slot: "8 pm" },
  { name: "T17", seats: 2, slot: "9 pm" },
  { name: "VIP 3", seats: 8, slot: "10 pm" },
  { name: "Bar 6", seats: 2, slot: "8 pm" },
];
const PACE = 420;
const COLUMN_IN = 2; // the step at which the new column is there. After it, one row is filled at a time
const LAST = COLUMN_IN + TABLES.length;

/** A table with rows in it gets a new column, and then every old row gets its value. */
const MigrationDemo = () => {
  const { step, isDone, play } = useSteps(LAST, PACE);
  const hasColumn = step >= COLUMN_IN;

  return (
    <div className="migration">
      <p className="migration__change">
        <Icon name={isDone ? "check" : "database"} size={18} />
        <code>add column slot</code>
      </p>
      <table className={hasColumn ? "has-column" : ""}>
        <thead>
          <tr>
            <th scope="col">table</th>
            <th scope="col">seats</th>
            <th scope="col">slot</th>
          </tr>
        </thead>
        <tbody>
          {TABLES.map(({ name, seats, slot }, index) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{seats}</td>
              <td>{step > COLUMN_IN + index ? <b>{slot}</b> : "…"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="work__says" aria-live="polite">
        {isDone ? "New column in, all four rows still here." : "The changeset is running."}
      </p>
      <button type="button" className="work__button" disabled={!isDone} onClick={play}>
        <Icon name="loop" size={20} /> Run it again
      </button>
    </div>
  );
};

export default MigrationDemo;
