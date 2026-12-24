import { inIndianDigits } from "../../lib/money";
import "../../styles/rollingNumber.css";

const DIGITS = "0123456789";

/** A number whose digits roll to the next value, like the meter in an old taxi. */
const RollingNumber = ({ value, isMoney = false }) => {
  const text = `${isMoney ? "₹" : ""}${inIndianDigits(value)}`;
  return (
    <span className="rolling" role="img" aria-label={text}>
      {[...text].map((letter, index) => (
        // Counted from the right, so the last digit stays the last digit when the number grows
        <span key={text.length - index} className={DIGITS.includes(letter) ? "rolling__digit" : ""} aria-hidden="true">
          {DIGITS.includes(letter) ? (
            <span style={{ "--digit": letter }}>
              {[...DIGITS].map((digit) => (
                <i key={digit}>{digit}</i>
              ))}
            </span>
          ) : (
            letter
          )}
        </span>
      ))}
    </span>
  );
};

export default RollingNumber;
