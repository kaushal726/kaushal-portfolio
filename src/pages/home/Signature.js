import { useState } from "react";
import WrittenName from "./WrittenName";
import "../../styles/signature.css";

/** The name at the top of Home. Press it to see it written again. */
const Signature = ({ onWritten, onPenMove }) => {
  const [run, setRun] = useState(0);

  return (
    <button type="button" className="signature" onClick={() => setRun(run + 1)} aria-label="Kaushal Raj, signed. Write it again">
      <WrittenName run={run} onWritten={onWritten} onPenMove={onPenMove} />
    </button>
  );
};

export default Signature;
