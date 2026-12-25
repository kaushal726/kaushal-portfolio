import photo from "../../assets/kaushal-cutout.webp";
import "../../styles/portrait.css";

/** Kaushal, cut out of his photo, standing on whatever is behind him. */
const Portrait = ({ className = "" }) => (
  <img className={`portrait ${className}`} src={photo} alt="Kaushal Raj" width="1500" height="1920" data-reveal />
);

export default Portrait;
