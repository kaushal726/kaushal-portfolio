import ArchitectureList from "../../components/ui/ArchitectureList";
import Heading from "../../components/ui/Heading";
import { architectures } from "../../content/architectures";

const Cards = () => (
  <div className="systems">
    {architectures.map(({ name, tagline, text, stack, color, Art }) => (
      <article key={name} className="system" style={{ background: color }} data-reveal>
        <div className="system__art">
          <Art />
        </div>
        <div className="system__text">
          <h3>{name}</h3>
          <p className="system__tagline">{tagline}</p>
          <p>{text}</p>
          <div className="row">
            {stack.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </div>
      </article>
    ))}
  </div>
);

const ArchitectureGallery = () => (
  <section id="architectures" className="panel" style={{ "--tint": "#F4F3F6" }}>
    <Heading>Architectures I’ve built with</Heading>
    <ArchitectureList look="tiles">
      <Cards />
    </ArchitectureList>
  </section>
);

export default ArchitectureGallery;
