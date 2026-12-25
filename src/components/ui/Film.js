import { useFilm } from "../../hooks/useFilm";
import Icon from "./Icon";
import "../../styles/film.css";

/** A film of a real screen, in the device it runs on. It moves in on what matters, and its parts can be tapped. */
const Film = ({ film }) => {
  const { src, poster, label, isPhone, width, height, parts } = film;
  const { rootRef, videoRef, playing, part, toggle, goTo, events } = useFilm(parts);
  const { x = 50, y = 50, zoom = 1 } = parts[part].focus ?? {};

  return (
    <div ref={rootRef} className={`film ${isPhone ? "film--phone" : "film--laptop"}`}>
      <div className="film__device">
        <div className={`film__screen ${playing ? "is-on" : ""}`}>
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            width={width}
            height={height}
            aria-label={label}
            style={{ transform: `scale(${zoom})`, transformOrigin: `${x}% ${y}%` }}
            preload="none"
            loop
            muted
            playsInline
            {...events}
          />
          <button type="button" className="film__toggle" aria-label={playing ? "Pause" : "Play"} onClick={toggle}>
            <span>
              <Icon name={playing ? "pause" : "play"} size={24} />
            </span>
          </button>
        </div>
      </div>
      <ol className="film__parts" style={{ "--parts": parts.length }}>
        {parts.map(({ at, title }, index) => (
          <li key={at}>
            <button type="button" aria-current={index === part ? "step" : undefined} onClick={() => goTo(index)}>
              {title}
              <i />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Film;
