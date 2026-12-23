import { useState } from "react";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import PhoneList from "../../components/ui/PhoneList";
import { systemLayers } from "../../content/ebillx";

const OPEN_FIRST = systemLayers[2].parts[0];

/** Four bars, one per layer, with the open one filled in. */
const Position = ({ current }) => (
  <div className="map-position" aria-hidden="true">
    {systemLayers.map(({ title }, index) => (
      <span key={title} className={index === current ? "map-position--on" : undefined} />
    ))}
  </div>
);

const LayerSheet = ({ parts }) => (
  <dl className="sheet-facts">
    {parts.map(({ name, detail }) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>{detail}</dd>
      </div>
    ))}
  </dl>
);

const SystemMap = () => {
  const [open, setOpen] = useState(OPEN_FIRST);

  return (
    <section className="panel panel--dark">
      <Heading>The whole system</Heading>
      <p className="lead">
        Every request travels down through these layers.
        <span className="wide-only"> Tap any part to see what it does and why it is there.</span>
      </p>
      <PhoneList items={systemLayers} renderSheet={(layer) => <LayerSheet {...layer} />}>
        <div className="system-map">
          {systemLayers.map(({ title, parts }, index) => (
            <div key={title} className="map-layer">
              {index > 0 && (
                <span className="map-layer__arrow">
                  <Icon name="arrowDown" size={18} stroke={2.6} />
                </span>
              )}
              <h3>{title}</h3>
              <div className="row">
                {parts.map((part) => (
                  <button key={part.name} type="button" aria-pressed={part === open} onClick={() => setOpen(part)}>
                    {part.name}
                  </button>
                ))}
              </div>
              {/* Opens inside its own layer on a tablet. On a wide screen the styles move it to the side panel. */}
              {parts.includes(open) && (
                <div className="map-detail" aria-live="polite">
                  <div key={open.name} className="swap">
                    <h4>{open.name}</h4>
                    <p>{open.detail}</p>
                  </div>
                  <Position current={index} />
                </div>
              )}
            </div>
          ))}
        </div>
      </PhoneList>
    </section>
  );
};

export default SystemMap;
