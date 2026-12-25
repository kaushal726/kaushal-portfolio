import { portrait, portraitFiles } from "../../content/portrait";
import "../../styles/portrait.css";

/** Kaushal, cut out of his photo, standing on whatever is behind him. `sizes` is how wide he is on the page, `loading` is "lazy" far down a page. */
const Portrait = ({ className = "", sizes, loading }) => (
  <img
    className={`portrait ${className}`}
    loading={loading}
    src={portrait}
    srcSet={portraitFiles}
    sizes={sizes}
    alt="Kaushal Raj"
    width="1500"
    height="1920"
    data-reveal
  />
);

export default Portrait;
