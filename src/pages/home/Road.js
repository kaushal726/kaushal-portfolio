import { road } from "../../content/profile";
import Heading from "../../components/ui/Heading";

const Road = () => (
  <section id="road" className="panel" style={{ "--tint": "#EAE6FF" }}>
    <Heading>The road so far</Heading>
    <div className="road">
      <svg className="road__path" aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path
          d="M0 30C60 16 100 12 150 12C300 12 300 48 450 48S600 12 750 12S900 48 1050 48C1100 48 1140 44 1200 30"
          fill="none"
          stroke="#14141a"
          strokeWidth="4"
          strokeDasharray="8 8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ol className="road__stops">
        {road.map(({ when, title, text, color, dark, Art }) => (
          <li key={when} className={dark ? "stop stop--dark" : "stop"} style={{ "--stop": color }} data-reveal>
            <div className="stop__art">
              <Art />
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

export default Road;
