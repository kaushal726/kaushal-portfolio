import { Link } from "react-router-dom";
import Heading from "../../components/ui/Heading";
import SliderArrows from "../../components/ui/SliderArrows";
import SliderDots from "../../components/ui/SliderDots";
import { ebillxHighlights } from "../../content/ebillxRules";
import { useSlider } from "../../hooks/useSlider";
import "../../styles/deck.css";

const START = 2; // opens in the middle, so the fan has cards on both sides
const titles = ebillxHighlights.map(({ title }) => title);

/** What e-BillX does well, held like a hand of cards that turns with the finger. */
const EbillxDeck = () => {
  const { ref, current, goTo, previous, next, dragHandlers } = useSlider(ebillxHighlights.length, START);

  const bringForward = (event, index) => {
    if (index === current) return;
    event.preventDefault();
    goTo(index);
  };

  return (
    <section className="panel panel--dark">
      <div className="deck__top">
        <Heading>What holds e‑BillX up</Heading>
        <SliderArrows onPrevious={previous} onNext={next} />
      </div>
      <div ref={ref} className="deck" role="group" aria-label="What holds e‑BillX up" {...dragHandlers}>
        {ebillxHighlights.map(({ title, text, Art, to }, index) => (
          <div key={title} className="deck__place" style={{ "--index": index, zIndex: -Math.abs(index - current) }}>
            <Link
              to={to}
              className="deck__card"
              draggable={false}
              onClick={(event) => bringForward(event, index)}
              onFocus={(event) => event.target.matches(":focus-visible") && goTo(index)}
            >
              <div className="deck__art">
                <Art />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </Link>
          </div>
        ))}
      </div>
      <SliderDots names={titles} current={current} onSelect={goTo} />
    </section>
  );
};

export default EbillxDeck;
