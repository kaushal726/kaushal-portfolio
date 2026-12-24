import { useRef } from "react";
import Icon from "../../components/ui/Icon";
import { systemLayers } from "../../content/ebillx";

const SWIPE = 40; // px

/** For a narrow screen: you sit in the train. One stop fills the window, and the line moves past underneath. */
const SystemRide = ({ stops, open, onOpen }) => {
  const touchRef = useRef(null);
  const { name, detail, layer, layerTitle, color } = stops[open];
  const atEnd = open === stops.length - 1;
  const goBy = (by) => onOpen(Math.min(stops.length - 1, Math.max(0, open + by)));

  const onTouchEnd = ({ changedTouches }) => {
    const moved = changedTouches[0].clientX - touchRef.current;
    if (Math.abs(moved) > SWIPE) goBy(moved < 0 ? 1 : -1);
  };

  return (
    <div className="ride" style={{ "--line": color }}>
      <div className="ride__layers" role="group" aria-label="Go to a layer">
        {systemLayers.map(({ title, icon }, index) => (
          <button
            key={title}
            type="button"
            aria-label={title}
            aria-pressed={index === layer}
            onClick={() => onOpen(stops.findIndex((stop) => stop.layer === index))}
          >
            <Icon name={icon} size={24} />
          </button>
        ))}
      </div>
      <div
        className="ride__window"
        onTouchStart={({ touches }) => {
          touchRef.current = touches[0].clientX;
        }}
        onTouchEnd={onTouchEnd}
      >
        <div key={name} className="swap" aria-live="polite">
          <p className="ride__layer">{layerTitle}</p>
          <h3>{name}</h3>
          <p>{detail}</p>
        </div>
        <div className="ride__track" aria-hidden="true">
          <ol style={{ "--open": open }}>
            {stops.map((stop, index) => (
              <li key={stop.name} style={{ "--line": stop.color }} />
            ))}
          </ol>
        </div>
      </div>
      <div className="ride__buttons">
        <button type="button" className="ride__back" aria-label="Previous stop" disabled={!open} onClick={() => goBy(-1)}>
          <Icon name="arrowLeft" size={24} />
        </button>
        <button type="button" className="ride__next" onClick={() => (atEnd ? onOpen(0) : goBy(1))}>
          {atEnd ? "Ride again" : `Next: ${stops[open + 1].name}`}
          <Icon name={atEnd ? "loop" : "arrowRight"} size={22} />
        </button>
      </div>
    </div>
  );
};

export default SystemRide;
