import { useNow } from "../../hooks/useNow";
import { greeting, isIndianTime, longDay, timeInIndia, twoDigits } from "../../lib/time";

const ClockTile = () => {
  const now = useNow();
  const seconds = twoDigits(now.getSeconds());

  return (
    <div className="tile clock" data-reveal>
      <div className="clock__day">
        <span>{longDay(now)}</span>
        {!isIndianTime(now) && <span className="clock__india">{timeInIndia(now)} in India</span>}
      </div>
      <div className="clock__time" role="timer" aria-label="The time where you are">
        <span className="clock__digits">
          {twoDigits(now.getHours())}:{twoDigits(now.getMinutes())}
        </span>
        <span className="clock__seconds">
          <span key={seconds}>{seconds}</span>
        </span>
      </div>
      <p>{greeting(now)}</p>
    </div>
  );
};

export default ClockTile;
