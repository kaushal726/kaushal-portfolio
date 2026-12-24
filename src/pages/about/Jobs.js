import { useState } from "react";
import Heading from "../../components/ui/Heading";
import { jobs } from "../../content/career";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useStack } from "../../hooks/useStack";
import { PHONE } from "../../lib/media";
import ProjectCard from "./ProjectCard";
import ProjectReel from "./ProjectReel";
import "../../styles/career.css";

/** One company on a whole screen, in one colour. */
const Poster = ({ company, tone, title, dates, text, children }) => (
  <article className={`poster poster--${tone}`}>
    <header className="poster__head">
      <h3>{company}</h3>
      <div>
        <p className="poster__role">
          {title}, {dates}
        </p>
        <p className="poster__text">{text}</p>
      </div>
    </header>
    {children}
  </article>
);

const Jobs = () => {
  const Projects = useMediaQuery(PHONE) ? ProjectReel : ProjectCard;
  const [touched, setTouched] = useState(false);
  const stackRef = useStack();

  return (
    <section ref={stackRef} id="jobs" className="posters">
      {jobs.map(({ builds, ...job }, index) => (
        <Poster key={job.company} {...job}>
          {index === 0 && <Heading>Where I’ve worked</Heading>}
          <Projects builds={builds} hinting={index === 0 && !touched} onTouch={() => setTouched(true)} />
        </Poster>
      ))}
    </section>
  );
};

export default Jobs;
