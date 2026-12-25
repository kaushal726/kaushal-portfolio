import Car from "../../components/illustrations/Car";
import Heading from "../../components/ui/Heading";
import { road } from "../../content/profile";
import { useRoad } from "../../hooks/useRoad";

const LINE = "M0 30C60 16 100 12 150 12C300 12 300 48 450 48S600 12 750 12S900 48 1050 48C1100 48 1140 44 1200 30";

const Line = ({ className }) => (
  <svg className={`road__line ${className}`} viewBox="0 0 1200 60" preserveAspectRatio="none">
    <path
      d={LINE}
      fill="none"
      stroke="#14141a"
      strokeWidth="4"
      strokeDasharray="8 8"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

const Road = () => {
  const { rootRef, visit } = useRoad();

  return (
    <section id="road" className="panel panel--blush">
      <Heading>The road so far</Heading>
      <div ref={rootRef} className="road">
        <div className="road__path" aria-hidden="true">
          <Line className="road__line--ahead" />
          <Line className="road__line--done" />
          <Car />
        </div>
        <ol className="road__stops">
          {road.map(({ when, title, text, dark, photo, alt }, index) => (
            <li key={when} className={dark ? "stop stop--dark" : "stop"} onPointerEnter={() => visit(index)}>
              <div className="stop__photo">
                <img src={photo} alt={alt} loading="lazy" />
              </div>
              <div className="stop__text">
                <span className="stop__when">{when}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Road;
