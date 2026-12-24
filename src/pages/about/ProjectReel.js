import { useReel } from "../../hooks/useReel";
import { useSeen } from "../../hooks/useSeen";
import { demos } from "./work/demos";
import "../../styles/reel.css";

/** The projects on a phone: swipe from one to the next, as if they sat on a drum. The names above work like the modes of a camera. */
const ProjectReel = ({ builds, hinting, onTouch }) => {
  const { slidesRef, namesRef, open, goTo, onPointerDown } = useReel(builds.length);
  const seen = useSeen(slidesRef);

  return (
    <div className="reel">
      {builds.length > 1 && (
        <div className="reel__strip" role="group" aria-label="Projects" onPointerDown={onPointerDown}>
          <div ref={namesRef} className="reel__names">
            {builds.map(({ short, demo }, index) => (
              <button key={demo} type="button" aria-pressed={index === open} onClick={() => goTo(index)}>
                {short}
              </button>
            ))}
          </div>
        </div>
      )}
      <ul ref={slidesRef} className={`reel__slides ${seen && hinting ? "is-hinting" : ""}`} onPointerDown={onTouch}>
        {builds.map(({ title, text, stack, demo }, index) => {
          const Demo = demos[demo];
          const near = Math.abs(index - open) < 2;
          return (
            <li key={demo} onClick={index === open ? undefined : () => goTo(index)}>
              <article inert={index === open ? undefined : ""}>
                <div className="reel__stage">
                  <div className="work">{seen && near && <Demo />}</div>
                </div>
                <h4>{title}</h4>
                <p>{text}</p>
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
