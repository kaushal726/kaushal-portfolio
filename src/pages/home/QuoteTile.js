import { useFitText } from "../../hooks/useFitText";
import { useQuote } from "../../hooks/useQuote";
import Icon from "../../components/ui/Icon";

const TEXT_SIZE = { min: 24, max: 120 };

const QuoteTile = () => {
  const { quote, next } = useQuote();
  const { text, author, note } = quote;
  const textRef = useFitText(text, TEXT_SIZE);

  return (
    <figure className="tile quote" data-reveal>
      <div className="quote__top">
        <h3 className="tile__title">Quote of the day</h3>
        <span className="quote__mark" aria-hidden="true">
          “
        </span>
      </div>
      <div className="quote__box" aria-live="polite">
        <blockquote ref={textRef} key={text}>
          {text}
        </blockquote>
      </div>
      <figcaption className="quote__foot">
        <div>
          <p className="quote__author">{author}</p>
          {note && <p className="quote__note">{note}</p>}
        </div>
        <button
          type="button"
          className="round quote__next"
          aria-label="Another quote"
          onClick={next}
        >
          <Icon name="arrowRight" />
        </button>
      </figcaption>
    </figure>
  );
};

export default QuoteTile;
