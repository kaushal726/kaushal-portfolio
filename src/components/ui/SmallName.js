import { useRef } from "react";
import { useSeen } from "../../hooks/useSeen";
import "../../styles/smallName.css";

/** The signature in the colour of the text around it. It comes out of a blur, and a wave of colour runs through it once. */
const SmallName = () => {
  const ref = useRef(null);
  const seen = useSeen(ref, "0px");
  return <span ref={ref} className={`small-name ${seen ? "is-seen" : ""}`} aria-hidden="true" />;
};

export default SmallName;
