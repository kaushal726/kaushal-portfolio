import { useRef } from "react";
import { useSeen } from "../../hooks/useSeen";
import "../../styles/marked.css";

const ANYWHERE = "0px";

const Mark = ({ children }) => {
  const ref = useRef(null);
  const seen = useSeen(ref, ANYWHERE);

  return (
    <mark ref={ref} className={`marked ${seen ? "is-seen" : ""}`}>
      {children}
    </mark>
  );
};

/** Text whose *starred* words are marked with a highlighter, for people who only skim. Two or three to a paragraph, or none stand out. */
const Marked = ({ children }) =>
  children.split("*").map((part, index) => (index % 2 ? <Mark key={index}>{part}</Mark> : part));

export default Marked;
