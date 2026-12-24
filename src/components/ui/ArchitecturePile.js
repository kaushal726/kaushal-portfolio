import Heading from "./Heading";
import SliderDots from "./SliderDots";
import { architectures } from "../../content/architectures";
import { PHONE } from "../../lib/media";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePile } from "../../hooks/usePile";
import "../../styles/pile.css";

const TILTS = [-3, 4, -5, 3, -4, 5, -2, 4]; // degrees, so the pile looks put down by hand
const names = architectures.map(({ name }) => name);

const Names = ({ top, onPick }) => (
  <ul className="pile-names">
    {names.map((name, index) => (
      <li key={name}>
        <button type="button" aria-pressed={index === top} onClick={() => onPick(index)}>
          {name}
        </button>
      </li>
    ))}
  </ul>
);

/** The architectures as a pile of cards to throw around, with their names beside it. */
const ArchitecturePile = () => {
  const { ref, order, top, pick, dragHandlers } = usePile(architectures.length);
  const phone = useMediaQuery(PHONE); // there, dots stand in for the names

  return (
    <section id="architectures" className="panel panel--lilac pile-section">
      <div>
        <Heading>Architectures I’ve built with</Heading>
        {!phone && <Names top={top} onPick={pick} />}
        <p className="pile-hint">Grab the top card and throw it.</p>
      </div>
      <div ref={ref} className="pile">
        {architectures.map(({ name, tagline, text, stack, Art }, index) => {
          const depth = order.indexOf(index);
          return (
            <article
              key={name}
              className="pile__card"
              aria-hidden={index !== top}
              style={{ "--depth": depth, "--tilt": `${TILTS[index % TILTS.length]}deg`, zIndex: order.length - depth }}
              {...(index === top && dragHandlers)}
            >
              <div className="pile__art">
                <Art />
              </div>
              <h3>{name}</h3>
              <p className="pile__tagline">{tagline}</p>
              <p>{text}</p>
              <div className="row pile__stack">
                {stack.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      {phone && <SliderDots names={names} current={top} onSelect={pick} />}
    </section>
  );
};

export default ArchitecturePile;
