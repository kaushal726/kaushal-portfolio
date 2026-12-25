import WorkStory from "../../components/ui/WorkStory";
import { useReel } from "../../hooks/useReel";
import { useSeen } from "../../hooks/useSeen";
import Showcase from "./Showcase";
import "../../styles/reel.css";

/** The projects on a phone: swipe from one to the next, as if they sat on a drum. The names above work like the modes of a camera. */
const ProjectReel = ({ builds, start, hinting, onTouch }) => {
  const { slidesRef, namesRef, open, goTo, onPointerDown } = useReel(builds.length, start);
  const seen = useSeen(slidesRef);

  return (
    <div className="reel on-dark">
      {builds.length > 1 && (
        <div className="reel__strip" role="group" aria-label="Projects" onPointerDown={onPointerDown}>
          <div ref={namesRef} className="reel__names">
            {builds.map(({ short }, index) => (
              <button key={short} type="button" aria-pressed={index === open} onClick={() => goTo(index)}>
                {short}
              </button>
            ))}
          </div>
        </div>
      )}
      <ul ref={slidesRef} className={`reel__slides ${seen && hinting ? "is-hinting" : ""}`} onPointerDown={onTouch}>
        {builds.map(({ title, short, text, story, stack, demo, clip, photo }, index) => {
          const near = Math.abs(index - open) < 2;
          return (
            <li key={short} onClick={index === open ? undefined : () => goTo(index)}>
              <article inert={index === open ? undefined : ""}>
                <div className="reel__stage">{seen && near && <Showcase demo={demo} clip={clip} photo={photo} />}</div>
                <h4>{title}</h4>
                <WorkStory text={text} story={story} />
                <p className="reel__stack">{stack.join(", ")}</p>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ProjectReel;
