import { Link } from "react-router-dom";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import Portrait from "../../components/ui/Portrait";
import { jobs } from "../../content/career";
import { clips } from "../../content/clips";
import { jobsPath, routes } from "../../content/site";
import "../../styles/workEnding.css";

const { map, event } = clips;

/** The companies, each a link that opens it in "Where I've worked", beside screens of the real products. */
const Companies = () => (
  <section className="panel past">
    <div className="past__words">
      <Heading>Where I’ve worked</Heading>
      <ul>
        {jobs.map(({ company, dates, builds }) => (
          <li key={company}>
            <Link to={jobsPath} state={{ project: builds[0].short }}>
              <b>{company}</b>
              <span>{dates}</span>
              <Icon name="arrowRight" size={22} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div className="past__screens" aria-hidden="true">
      <img className="past__laptop" src={map.poster} width={map.width} height={map.height} alt="" loading="lazy" />
      <img className="past__phone" src={event.poster} width={event.width} height={event.height} alt="" loading="lazy" />
    </div>
  </section>
);

const Hello = () => (
  <Link className="panel hello" to={routes.contact}>
    <span className="hello__words">
      <span className="title">Need someone who thinks like this?</span>
      <span className="button">
        Say hi <Icon name="arrowRight" size={18} />
      </span>
    </span>
    <span className="hello__photo">
      <Portrait sizes="(max-width: 760px) 190px, 340px" loading="lazy" />
    </span>
  </Link>
);

/** How the Projects page ends: the companies and a hello, side by side. */
const WorkEnding = () => (
  <div className="work-ending">
    <Companies />
    <Hello />
  </div>
);

export default WorkEnding;
