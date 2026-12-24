import { useEffect, useMemo, useState } from "react";
import { QR_SIZE, qrPath } from "./fakeQr";
import "../../../styles/work/qr.css";

const LIFE = 5000; // how long one code lasts here
const viewBox = `0 0 ${QR_SIZE} ${QR_SIZE}`;

const Qr = ({ code }) => {
  const path = useMemo(() => qrPath(code), [code]);
  return (
    <svg viewBox={viewBox} shapeRendering="crispEdges" aria-hidden="true">
      <path d={path} />
    </svg>
  );
};

const READY = "ready";
const SAVED = "saved";
const REFUSED = "refused";
const ENTERED = "entered";

const says = {
  [READY]: "Try to cheat it. Take a screenshot.",
  [SAVED]: "Got it. Now show the screenshot at the door.",
  [REFUSED]: "That’s an old code. Show the ticket itself.",
  [ENTERED]: "That one works. Have a good night.",
};

/** A ticket whose code keeps changing, and a screenshot of it that is soon worth nothing. */
const QrDemo = () => {
  const [code, setCode] = useState(1);
  const [shot, setShot] = useState(null);
  const [state, setState] = useState(READY);

  // Starts over after a scan of the screenshot, which asks for a new code at once
  useEffect(() => {
    const timer = setTimeout(() => setCode(code + 1), LIFE);
    return () => clearTimeout(timer);
  }, [code]);

  const next = {
    [READY]: ["Take a screenshot", () => { setShot(code); setState(SAVED); }],
    [SAVED]: ["Show the screenshot", () => { if (shot === code) setCode(code + 1); setState(REFUSED); }],
    [REFUSED]: ["Show the ticket", () => setState(ENTERED)],
    [ENTERED]: ["Start again", () => { setShot(null); setState(READY); }],
  };
  const [label, act] = next[state];

  return (
    <div className={`qr is-${state}`}>
      <div className="qr__table">
        <div className="qr__ticket">
          <p>
            <b>Saturday night</b>
            Entry for 2
          </p>
          <div className="qr__code">
            <Qr code={code - 1} />
            <div key={code} className="qr__new">
              <Qr code={code} />
            </div>
          </div>
          <i key={code} className="qr__time" style={{ "--life": `${LIFE}ms` }} />
        </div>
        {shot && (
          <div className="qr__shot">
            <Qr code={shot} />
          </div>
        )}
      </div>
      <p className="work__says" aria-live="polite">
        {says[state]}
      </p>
      <button type="button" className="work__button" onClick={act}>
        {label}
      </button>
    </div>
  );
};

export default QrDemo;
