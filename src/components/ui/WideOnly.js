import { PHONE } from "../../lib/media";
import { useMediaQuery } from "../../hooks/useMediaQuery";

/** Detail that a phone leaves out altogether. */
const WideOnly = ({ children }) => (useMediaQuery(PHONE) ? null : children);

export default WideOnly;
