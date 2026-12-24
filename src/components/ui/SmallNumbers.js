import { smallNumbers } from "../../content/ebillx";
import "../../styles/smallNumbers.css";

/** The size of e-BillX in one quiet line, for whoever wants to know. */
const SmallNumbers = () => (
  <ul className="small-numbers">
    {smallNumbers.map((number) => (
      <li key={number}>{number}</li>
    ))}
  </ul>
);

export default SmallNumbers;
