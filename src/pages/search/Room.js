import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../../components/ui/Icon";
import Photo from "../../components/ui/Photo";
import { arrangeRoom } from "./roomLayout";
import { useTorch } from "./useTorch";

const COLORS = ["#ffcb2f", "#8fdcb0", "#a9c4ff", "#ffb3c7", "#cbbcf6", "#86d5d8"];
const NOWHERE = { x: 0, y: 0, width: 120, height: 100, turn: 0, state: "away" };

export const optionId = (index) => `place-${index}`;

/** The width of an element and the height of the window, kept up to date. */
const useRoomSize = (ref) => {
  const [size, setSize] = useState({ width: 0, viewport: 0 });
  useEffect(() => {
    const measure = () => setSize({ width: ref.current.clientWidth, viewport: window.innerHeight });
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref]);
  return size;
};

/** The title, with the part that was typed marked. */
const Title = ({ title, typed }) => {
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

const Place = ({ place, index, color, spot, typed, chosen }) => {
  const { title, text, icon, to, photo, Art, tint } = place;
  const { x, y, width, height, turn, state } = spot;
  const front = state === "front";
  const away = state === "away";

  return (
    <Link
      id={optionId(index)}
      className={`place place--${state} ${chosen ? "is-chosen" : ""}`}
      style={{
        width,
        height,
        transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${away ? 0 : 1})`,
        "--color": COLORS[color % COLORS.length],
        "--index": index,
      }}
      to={to}
      role="option"
      aria-selected={chosen}
      aria-hidden={away || undefined}
      tabIndex={away ? -1 : undefined}
    >
      <span className="place__body">
        {front && (
          <span className={`place__art ${tint ? "place__art--tint" : ""}`} style={{ background: tint }}>
            {photo && <Photo className="place__photo" photo={photo} sizes="(max-width: 760px) 90vw, 600px" />}
            {Art && <Art />}
            {!photo && !Art && <Icon name={icon} size={92} stroke={1.4} />}
          </span>
        )}
        <Icon name={icon} size={24} />
        <span className="place__text">
          <Title title={title} typed={typed} />
          {state !== "idle" && <span>{text}</span>}
        </span>
      </span>
    </Link>
  );
};

/** A dark room with everything on this site in it, and a torch. What was found comes forward. */
const Room = ({ places, results, typed, active, steered, phone }) => {
  const roomRef = useRef(null);
  const lightRef = useRef(null);
  const tilesRef = useRef(null);
  const size = useRoomSize(roomRef);
  const { spots, height } = arrangeRoom({ results, active, typed, phone, ...size });
  const list = places.map((place) => spots.get(place));
  const chosen = typed || steered ? places.indexOf(results[active]) : -1;
  useTorch({ roomRef, lightRef, tilesRef, spots: list, chosen, phone });

  return (
    <div ref={roomRef} className="room" style={{ height }}>
      <div ref={lightRef} className="room__light" />
      <div ref={tilesRef} id="results" role="listbox" aria-label="Results">
        {places.map((place, i) => (
          <Place
            key={place.title}
            place={place}
            index={i}
            color={typed && list[i] ? results.indexOf(place) : i}
            spot={list[i] ?? NOWHERE}
            typed={typed}
            chosen={i === chosen}
          />
        ))}
      </div>
    </div>
  );
};

export default Room;
