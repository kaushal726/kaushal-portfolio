import { forwardRef } from "react";
import { Link } from "react-router-dom";
import Icon from "../../components/ui/Icon";

export const optionId = (index) => `result-${index}`;

/** The title, with the part that was typed marked. */
const Title = ({ title, query }) => {
  const typed = query.trim();
  const at = typed ? title.toLowerCase().indexOf(typed.toLowerCase()) : -1;
  if (at < 0) return <b>{title}</b>;
  return (
    <b>
      {title.slice(0, at)}
      <mark>{title.slice(at, at + typed.length)}</mark>
      {title.slice(at + typed.length)}
    </b>
  );
};

const groupByKind = (results) => {
  const groups = new Map();
  results.forEach((entry, index) => {
    groups.set(entry.kind, [...(groups.get(entry.kind) ?? []), { ...entry, index }]);
  });
  return [...groups];
};

/** One group per kind while browsing; once something is typed, one list with the best match first. */
const ResultList = forwardRef(({ results, query, active, onPoint }, ref) => {
  const browsing = !query.trim();
  const groups = browsing ? groupByKind(results) : [["Result", results.map((entry, index) => ({ ...entry, index }))]];

  return (
    <div ref={ref} id="results" role="listbox" aria-label="Results">
      {groups.map(([kind, entries]) => (
        <div key={kind} className="result-group" role="group" aria-label={`${kind}s`}>
          {browsing && <h2 aria-hidden="true">{`${kind}s`}</h2>}
          <div className="result-group__rows">
            {entries.map(({ index, title, text, icon, tint, ink, to, kind: ownKind }) => (
              <Link
                key={title}
                id={optionId(index)}
                className="result"
                role="option"
                aria-selected={index === active}
                to={to}
                onPointerMove={({ pointerType }) => pointerType === "mouse" && index !== active && onPoint(index)}
              >
                <span className="result__icon" style={{ "--icon-tint": tint, "--icon-ink": ink }}>
                  <Icon name={icon} size={24} />
                </span>
                <span className="result__text">
                  <Title title={title} query={query} />
                  <span>{text}</span>
                </span>
                {!browsing && <span className="result__kind">{ownKind}</span>}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
});

export default ResultList;
