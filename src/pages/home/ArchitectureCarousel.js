import { architectures } from "../../content/architectures";
import { useSlider } from "../../hooks/useSlider";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";

const ArchitectureCarousel = () => {
  const { ref, current, goTo, previous, next, dragHandlers } = useSlider(architectures.length);

  return (
    <section id="architectures" className="panel" style={{ "--tint": "#FFF0C4" }}>
      <div className="carousel__top">
        <Heading>Architectures I’ve built with</Heading>
        <div className="row">
          <button type="button" className="round" onClick={previous} aria-label="Previous">
            <Icon name="arrowLeft" />
          </button>
          <button type="button" className="round" onClick={next} aria-label="Next">
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>
      <div ref={ref} className="carousel__row" role="group" aria-label="Architectures" tabIndex={0} {...dragHandlers}>
        {architectures.map(({ name, tagline, text, stack, color, Art }, index) => (
          <article
            key={name}
            className={`slide-card ${index === current ? "slide-card--on" : ""}`}
            style={{ background: color }}
          >
            <div className="slide-card__text">
              <h3>{name}</h3>
              <p className="slide-card__tagline">{tagline}</p>
              <p>{text}</p>
              <p className="slide-card__stack">{stack.join(", ")}</p>
            </div>
            <div className="slide-card__art">
              <Art />
            </div>
          </article>
        ))}
      </div>
      <div className="carousel__dots">
        {architectures.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-label={`Show ${name}`}
            aria-current={index === current}
            onClick={() => goTo(index)}
          >
            <span />
          </button>
        ))}
      </div>
    </section>
  );
};

export default ArchitectureCarousel;
