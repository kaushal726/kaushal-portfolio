import { useState } from "react";
import { useLocation } from "react-router-dom";
import Heading from "../../components/ui/Heading";
import { jobs } from "../../content/career";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { PHONE } from "../../lib/media";
import ProjectCard from "./ProjectCard";
import ProjectReel from "./ProjectReel";
import "../../styles/career.css";

/**
 * Every company in one poster. Press a name: its work opens in the same place, and the poster takes its colour.
 * A link can bring `state.project`, the short name of the project to open first.
 */
const Jobs = () => {
  const Projects = useMediaQuery(PHONE) ? ProjectReel : ProjectCard;
  const asked = useLocation().state?.project;
  const placeOf = (builds) => builds.findIndex(({ short }) => short === asked);
  const [open, setOpen] = useState(() =>
    Math.max(
      0,
      jobs.findIndex(({ builds }) => placeOf(builds) >= 0)
    )
  );
  const [touched, setTouched] = useState(Boolean(asked));
  const { company, tone, title, text, builds } = jobs[open];

  return (
    <section id="jobs" className={`poster poster--${tone}`}>
      <Heading>Where I’ve worked</Heading>
      <div className="poster__companies" role="group" aria-label="Companies">
        {jobs.map((job, index) => (
          <button key={job.company} type="button" aria-pressed={index === open} onClick={() => setOpen(index)}>
            <b>{job.company}</b>
            <span>{job.dates}</span>
          </button>
        ))}
      </div>
      <div key={company} className="poster__about" aria-live="polite">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <Projects
        key={`${company} work`}
        builds={builds}
        start={Math.max(0, placeOf(builds))}
        hinting={open === 0 && !touched}
        onTouch={() => setTouched(true)}
      />
    </section>
  );
};

export default Jobs;
