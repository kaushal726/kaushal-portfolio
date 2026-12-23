import { useState } from "react";
import Heading from "../../components/ui/Heading";
import { endpointGroups, methodCounts } from "../../content/ebillx";

const Endpoints = () => {
  const [group, setGroup] = useState(endpointGroups[0]);

  return (
    <section id="endpoints" className="panel" style={{ "--tint": "#DFF4F4" }}>
      <Heading>Ninety endpoints</Heading>
      <div className="methods" role="img" aria-label="47 GET, 26 POST, 9 PUT or PATCH and 8 DELETE">
        {methodCounts.map(({ method, count }) => (
          <span key={method} className={`methods__part method--${method}`} style={{ flexGrow: count }}>
            <b>{count}</b>
            <small>{method}</small>
          </span>
        ))}
      </div>
      <div className="endpoints">
        <div className="endpoints__groups">
          {endpointGroups.map((item) => (
            <button key={item.name} type="button" aria-pressed={item === group} onClick={() => setGroup(item)}>
              {item.name} <span>{item.endpoints.length}</span>
            </button>
          ))}
        </div>
        <div className="endpoints__list">
          <h3>{group.name}</h3>
          <ul key={group.name} className="enter" aria-live="polite">
            {group.endpoints.map(({ method, path }) => (
              <li key={`${method} ${path}`}>
                <b className={`method--${method === "PUT" ? "PATCH" : method}`}>{method}</b>
                <span>{path}</span>
              </li>
            ))}
          </ul>
          <p>Two more endpoints run scheduled jobs, behind a shared secret.</p>
        </div>
      </div>
    </section>
  );
};

export default Endpoints;
