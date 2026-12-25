import { memo } from "react";
import { Link } from "react-router-dom";
import Heading from "../../components/ui/Heading";
import Photo from "../../components/ui/Photo";
import SliderArrows from "../../components/ui/SliderArrows";
import SliderDots from "../../components/ui/SliderDots";
import { ebillxHighlights } from "../../content/ebillxRules";
import { useFan } from "../../hooks/useFan";
import "../../styles/deck.css";

const titles = ebillxHighlights.map(({ title }) => title);

// Kept out of the renders that follow the fan, so they cost nothing while it moves.
const Cards = memo(({ pick }) =>
  ebillxHighlights.map(({ title, text, photo, to }, index) => (
    <Link
      key={title}
      to={to}
      className="deck__card"
      draggable={false}
      onClick={(event) => !pick(index) && event.preventDefault()}
      onFocus={(event) => event.target.matches(":focus-visible") && pick(index)}
    >
      <Photo photo={photo} sizes="(max-width: 760px) 240px, 320px" loading="eager" draggable={false} />
      <h3>{title}</h3>
      <p>{text}</p>
      <i className="deck__shade" />
    </Link>
  )),
);

/** What e-BillX does well, held like a hand of cards that turns with the finger. */
const EbillxDeck = () => {
  const { ref, current, goTo, pick, previous, next, dragHandlers } = useFan(ebillxHighlights.length);

  return (
    <section className="panel panel--dark deck-section">
      <Heading>What holds e‑BillX up</Heading>
      <div ref={ref} className="deck" role="group" aria-label="What holds e‑BillX up" {...dragHandlers}>
        <Cards pick={pick} />
      </div>
      <div className="deck__turn">
        <SliderDots names={titles} current={current} onSelect={goTo} />
        <SliderArrows onPrevious={previous} onNext={next} />
      </div>
    </section>
  );
};

export default EbillxDeck;
