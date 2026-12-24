import NimbuMirchi from "../../../components/illustrations/NimbuMirchi";
import Icon from "../../../components/ui/Icon";
import { careerStart } from "../../../content/profile";
import { useFitText } from "../../../hooks/useFitText";
import { useNow } from "../../../hooks/useNow";
import { useQuote } from "../../../hooks/useQuote";
import { elapsedSince, greeting, plural, twoDigits } from "../../../lib/time";

const QUOTE_SIZE = { min: 22, max: 62 };

const PhoneClock = () => {
  const now = useNow();
  const { years, months, days } = elapsedSince(careerStart, now);

  return (
    <section id="now" className="panel phone">
      <h2>Right now</h2>
      <p className="phone__clock" role="timer" aria-label="The time where you are">
        {twoDigits(now.getHours())}:{twoDigits(now.getMinutes())}
        <span>{twoDigits(now.getSeconds())}</span>
      </p>
      <p className="phone__quiet">{greeting(now)}</p>
      <div className="phone__experience">
        <p className="phone__statement">
          {`${years}\u00a0${plural(years, "year")}, ${months}\u00a0${plural(months, "month")} and ${days}\u00a0${plural(days, "day")} of experience.`}
        </p>
        <NimbuMirchi />
      </div>
    </section>
  );
};

const PhoneQuote = () => {
  const { quote, next } = useQuote();
  const textRef = useFitText(quote.text, QUOTE_SIZE);

  return (
    <figure className="panel phone phone__quote" style={{ "--tint": "#FFE9A6" }}>
      <h2>Quote of the day</h2>
      <div className="phone__quote-box" aria-live="polite">
        <blockquote ref={textRef} key={quote.text} className="swap">
          {quote.text}
        </blockquote>
      </div>
      <figcaption>
        {quote.author}
        <button type="button" className="round" aria-label="Another quote" onClick={next}>
          <Icon name="arrowRight" />
        </button>
      </figcaption>
    </figure>
  );
};

const PhoneNow = () => (
  <>
    <PhoneClock />
    <PhoneQuote />
  </>
);

export default PhoneNow;
