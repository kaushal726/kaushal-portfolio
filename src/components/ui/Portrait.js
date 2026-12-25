import at320 from "../../assets/portrait/320.webp";
import at500 from "../../assets/portrait/500.webp";
import at640 from "../../assets/portrait/640.webp";
import at1000 from "../../assets/portrait/1000.webp";
import at1500 from "../../assets/portrait/1500.webp";
import "../../styles/portrait.css";

// Each file is made and sharpened for its own width: a browser that shrinks one big file leaves rough edges.
const FILES = `${at320} 320w, ${at500} 500w, ${at640} 640w, ${at1000} 1000w, ${at1500} 1500w`;

/** Kaushal, cut out of his photo, standing on whatever is behind him. `sizes` is how wide he is on the page. */
const Portrait = ({ className = "", sizes }) => (
  <img
    className={`portrait ${className}`}
    src={at640}
    srcSet={FILES}
    sizes={sizes}
    alt="Kaushal Raj"
    width="1500"
    height="1920"
    data-reveal
  />
);

export default Portrait;
