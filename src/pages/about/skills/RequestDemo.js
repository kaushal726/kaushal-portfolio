import { useState } from "react";
import { useSteps } from "../../../hooks/useSteps";
import "../../../styles/skills/request.css";

const ANSWERS = {
  true: { status: "200 OK", lines: ["{", '  "id": 42,', '  "items": 3,', '  "total": 1575', "}"] },
  false: { status: "401 Unauthorized", lines: ["{", '  "error": "Please sign in"', "}"] },
};
const LAST_STEP = 7; // the status, then every line

/** The same request, with and without signing in. */
const RequestDemo = () => {
  const [signedIn, setSignedIn] = useState(true);
  const { step, play } = useSteps(LAST_STEP, 150);
  const { status, lines } = ANSWERS[signedIn];

  const flip = () => {
    setSignedIn(!signedIn);
    play();
  };

  return (
    <div className="request">
      <div className="request__bar">
        <code>
          <b>GET</b> /orders/42
        </code>
        <button type="button" role="switch" aria-checked={signedIn} className="demo__switch" onClick={flip}>
          Signed in
          <span />
        </button>
      </div>
      <div className="request__answer">
        <p className={signedIn ? "is-good" : "is-bad"} style={{ opacity: step > 0 ? 1 : 0 }}>
          {status}
        </p>
        {lines.map((line, index) => (
          <code key={line} style={{ opacity: step > index + 1 ? 1 : 0 }}>
            {line}
          </code>
        ))}
      </div>
    </div>
  );
};

export default RequestDemo;
