import { careerStart } from "../../content/profile";
import NimbuMirchi from "../../components/illustrations/NimbuMirchi";
import { useNow } from "../../hooks/useNow";
import { elapsedSince, plural } from "../../lib/time";
import Heading from "../../components/ui/Heading";
import SlideToEmail from "../../components/ui/SlideToEmail";
import ClockTile from "./ClockTile";
import QuoteTile from "./QuoteTile";

const MINUTE = 60 * 1000; // often enough for the day to turn over while the page is open

const ExperienceTile = () => {
  const { years, months, days } = elapsedSince(careerStart, useNow(MINUTE));
  const parts = [
    [years, "year"],
    [months, "month"],
    [days, "day"],
  ];
  return (
    <div className="tile tile--experience" data-reveal>
      <p className="experience">
        {parts.map(([count, unit]) => (
          <span key={unit}>
            <b>{count}</b> {plural(count, unit)}
          </span>
        ))}
      </p>
      <div>
        <h3 className="tile__title">of experience</h3>
        <p className="tile__text">And counting.</p>
      </div>
      <NimbuMirchi />
    </div>
  );
};

const EmailTile = () => (
  <div className="tile tile--email" data-reveal>
    <div>
      <h3 className="tile__title">Slide to say hi</h3>
      <p className="tile__text">A role, a system you’re stuck on, or just a hello.</p>
    </div>
    <SlideToEmail>Email me</SlideToEmail>
  </div>
);

const RightNow = () => (
  <section id="now" className="panel">
    <Heading>Right now</Heading>
    <div className="bento">
      <ClockTile />
      <QuoteTile />
      <ExperienceTile />
      <EmailTile />
    </div>
  </section>
);

export default RightNow;
