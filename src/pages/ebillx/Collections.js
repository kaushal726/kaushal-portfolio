import { useState } from "react";
import Heading from "../../components/ui/Heading";
import { collections } from "../../content/ebillx";
import IndexCost from "./IndexCost";

const relation = (item, selected) => {
  if (item === selected) return "selected";
  if (selected.references.includes(item.name)) return "references";
  if (item.references.includes(selected.name)) return "referenced-by";
  return "none";
};

const Collections = () => {
  const [selected, setSelected] = useState(collections[1]);

  return (
    <section id="database" className="panel" style={{ "--tint": "#DCE9FF" }}>
      <Heading>Fifteen collections</Heading>
      <p className="lead">Pick one. Blue is what it points to, yellow is what points back at it.</p>
      <div className="collections">
        <div className="collections__grid">
          {collections.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`collection collection--${relation(item, selected)}`}
              aria-pressed={item === selected}
              onClick={() => setSelected(item)}
            >
              <b>{item.name}</b>
              <span>{item.summary}</span>
            </button>
          ))}
        </div>
        <div className="card collections__detail" aria-live="polite">
          <h3>{selected.name}</h3>
          <p>{selected.summary}</p>
          <h4>Indexes</h4>
          <ul key={selected.name} className="enter">
            {selected.indexes.map(({ fields, note }) => (
              <li key={fields}>
                <code>{`{ ${fields} }`}</code>
                {note && <b>{note}</b>}
              </li>
            ))}
          </ul>
          {!selected.indexes.length && <p>None yet. Shop and date is the next one to add.</p>}
        </div>
      </div>
      <IndexCost />
    </section>
  );
};

export default Collections;
