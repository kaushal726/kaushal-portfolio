import { useRef } from "react";
import { Link } from "react-router-dom";
import Icon from "../../components/ui/Icon";
import Photo from "../../components/ui/Photo";
import { mainWork } from "../../content/career";
import { photos } from "../../content/photos";
import { jobsPath } from "../../content/site";
import { useSeen } from "../../hooks/useSeen";
import Qr from "../about/work/Qr";
import "../../styles/mainWork.css";

const QUERIES = 13;
const JOIN = { x: 170, y: 60 }; // where the lines become one
const fromTop = (index) => (index / (QUERIES - 1)) * 120;

/** The ticket gets a new code, and the screenshot taken a moment ago is worth nothing. */
const TicketArt = () => (
  <div className="art-ticket">
    <div className="art-ticket__copy">
      <Qr code={1} />
      <b>Old</b>
    </div>
    <div className="art-ticket__pass">
      <p>Event pass</p>
      <div className="art-ticket__code">
        <Qr code={1} />
        <div className="art-ticket__new">
          <Qr code={2} />
        </div>
      </div>
    </div>
  </div>
);

const DevicesArt = () => (
  <Photo
    className="art-devices"
    photo={photos.offline}
    sizes="(max-width: 1300px) 270px, (max-width: 1600px) 350px, 500px"
  />
);

/** Many lines run into one. */
const QueriesArt = () => (
  <div className="art-queries">
    <svg viewBox="0 0 320 120" fill="none" aria-hidden="true">
      {Array.from({ length: QUERIES }, (_, index) => (
        <path
          key={index}
          pathLength="1"
          d={`M0 ${fromTop(index)}C90 ${fromTop(index)} 90 ${JOIN.y} ${JOIN.x} ${JOIN.y}`}
          style={{ "--order": index }}
        />
      ))}
      <path className="art-queries__one" pathLength="1" d={`M${JOIN.x} ${JOIN.y}H285`} />
    </svg>
    <span>
      <Icon name="database" size={26} />
    </span>
  </div>
);

const arts = {
  "Dynamic QR": { name: "ticket", Art: TicketArt },
  Offline: { name: "devices", Art: DevicesArt },
  "High load": { name: "queries", Art: QueriesArt },
};

const Tile = ({ title, short, playing }) => {
  const ref = useRef(null);
  const seen = useSeen(ref);
  const { name, Art } = arts[short];

  return (
    <Link
      ref={ref}
      className={`work-tile work-tile--${name} ${seen && playing ? "is-playing" : ""}`}
      to={jobsPath}
      state={{ project: short }}
    >
      <div className="work-tile__art">
        <Art />
      </div>
      <div className="work-tile__words">
        <span>
          <small>{short}</small>
          <b>{title}</b>
        </span>
        <span className="work-tile__go">
          <Icon name="arrowRight" size={20} />
        </span>
      </div>
    </Link>
  );
};

/** The main pieces of work, each with a small moving picture. Pressing one opens it in "Where I've worked". */
const MainWork = ({ playing = true }) => (
  <div className="main-work">
    <div className="main-work__tiles">
      {mainWork.map(({ title, short }) => (
        <Tile key={short} title={title} short={short} playing={playing} />
      ))}
    </div>
  </div>
);

export default MainWork;
