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
    <section id="now" className="panel phone" style={{ "--tint": "#DCE9FF" }}>
      <h2>Right now</h2>
      <p className="phone__clock" role="timer" aria-label="The time where you are">
        {twoDigits(now.getHours())}:{twoDigits(now.getMinutes())}
        <span>{twoDigits(now.getSeconds())}</span>
      </p>
      <p className="phone__quiet">{greeting(now)}</p>
      <p className="phone__statement phone__experience">
        {years} {plural(years, "year")}, {months} {plural(months, "month")} and {days} {plural(days, "day")} of building
        for the web, full-time.
      </p>
    </section>
  );
};

const PhoneQuote = () => {
  const { quote, next } = useQuote();
  const textRef = useFitText(quote.text, QUOTE_SIZE);

  return (
    <figure className="panel phone phone__quote" style={{ "--tint": "#FFD65C" }}>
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
