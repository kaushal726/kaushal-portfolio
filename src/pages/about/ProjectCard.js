import { useRef, useState } from "react";
import { useSeen } from "../../hooks/useSeen";
import ProjectTabs from "./ProjectTabs";
import Showcase from "./Showcase";

/** The list of projects and a white card that work like tabs: the card shows the one that is picked. */
const ProjectCard = ({ builds, hinting, onTouch }) => {
  const [open, setOpen] = useState(0);
  const stageRef = useRef(null);
  const seen = useSeen(stageRef);
  const { title, short, text, stack, demo, clip, photo } = builds[open];

  const show = (index) => {
    setOpen(index);
    onTouch();
  };

  return (
    <>
      {builds.length > 1 && <ProjectTabs builds={builds} open={open} onOpen={show} hinting={hinting} />}
      <div className="poster__card">
        <h4 key={title}>{title}</h4>
        <div ref={stageRef} className="poster__stage">
          {seen && <Showcase key={short} demo={demo} clip={clip} photo={photo} />}
        </div>
        <div key={short} className="poster__story" aria-live="polite">
          <p>{text}</p>
          <p className="poster__stack">{stack.join(", ")}</p>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
