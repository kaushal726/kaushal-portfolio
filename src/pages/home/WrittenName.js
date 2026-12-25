import { useEffect, useId, useRef, useState } from "react";
import { ReactComponent as SignatureShape } from "../../assets/signature.svg";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { REDUCED_MOTION } from "../../lib/media";
import { createSignaturePen, INK_SECONDS, signaturePlan } from "../../lib/signaturePen";
import "../../styles/writtenName.css";

const WIDTH = 2000;
const HEIGHT = 916;
const STAR = "M0-13Q2-2 13 0Q2 2 0 13Q-2 2-13 0Q-2-2 0-13Z";
const SPARK_COLORS = ["#ffcb2f", "#fff", "#8fe6df"];

// Fresh ink, from the oldest to the newest
const FRESH_INK = ["#d5f6f3", "#8fe6df", "#ffe9a3", "#ffcb2f"];
const SPARKS = 34;
const GLOW = 120; // the size of the light at the pen

/**
 * The signature, written once by a pen of light when it comes into view. Change `run` to have it written again.
 * With `skip` it is there from the start, without the pen.
 * `onPenMove(x, y)` gets the pen's place on the screen, `onWritten(isWritten)` comes when a run starts and ends.
 */
const WrittenName = ({ run, skip = false, onPenMove, onWritten }) => {
  const id = useId().replace(/:/g, "");
  const reduced = useMediaQuery(REDUCED_MOTION);
  const still = reduced || skip;
  const [written, setWritten] = useState(still);
  const svgRef = useRef(null);
  const piecesRef = useRef(null);
  const trailsRef = useRef(null);
  const sparksRef = useRef(null);
  const tipRef = useRef(null);
  const listeners = useRef({});
  listeners.current = { onPenMove, onWritten };

  useEffect(() => {
    let done = still;
    const report = () => {
      setWritten(done);
      listeners.current.onWritten(done);
    };
    report();
    if (still) return undefined;

    const pen = createSignaturePen({
      pieces: [...piecesRef.current.children],
      trails: [...trailsRef.current.children],
      sparks: [...sparksRef.current.children],
      tip: tipRef.current,
      onMove: ({ x, y }) => {
        const box = svgRef.current.getBoundingClientRect();
        listeners.current.onPenMove(box.left + (x / WIDTH) * box.width, box.top + (y / HEIGHT) * box.height);
      },
      onDone: () => {
        done = true;
        report();
      },
    });
    // If it goes off the screen half written, it starts over when it is back.
    const onScreen = new IntersectionObserver(([{ isIntersecting }]) => {
      if (done) return;
      if (isIntersecting) pen.write();
      else pen.stop();
    });
    onScreen.observe(svgRef.current);
    return () => {
      onScreen.disconnect();
      pen.stop();
    };
  }, [still, run]);

  return (
    <svg
      ref={svgRef}
      className={`written-name ${written ? "is-written" : ""} ${still ? "is-still" : ""}`}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <mask id={`${id}-shape`} maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
          <SignatureShape />
        </mask>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="#fff" />
          <stop offset="0.1" stopColor="#ffe9a3" stopOpacity="0.9" />
          <stop offset="0.32" stopColor="#ffcb2f" stopOpacity="0.32" />
          <stop offset="1" stopColor="#8fe6df" stopOpacity="0" />
        </radialGradient>
      </defs>
      <SignatureShape className="written-name__whole" fill="currentColor" />
      <g mask={`url(#${id}-shape)`}>
        <g ref={piecesRef} stroke="currentColor" className="written-name__pieces">
          {signaturePlan.pieces.map(({ d, width }) => (
            <path key={d} d={d} strokeWidth={width} pathLength="1" />
          ))}
        </g>
        <g ref={trailsRef} className="written-name__trails">
          {signaturePlan.strokes.map(({ d, length }) =>
            INK_SECONDS.map((seconds, i) => (
              <path key={d + seconds} d={d} stroke={FRESH_INK[i]} strokeWidth="38" pathLength={length} />
            ))
          )}
        </g>
      </g>
      <g ref={sparksRef}>
        {Array.from({ length: SPARKS }, (_, i) => (
          <path key={i} d={STAR} fill={SPARK_COLORS[i % SPARK_COLORS.length]} transform="scale(0)" />
        ))}
      </g>
      <circle ref={tipRef} className="written-name__tip" r={GLOW} fill={`url(#${id}-light)`} />
    </svg>
  );
};

export default WrittenName;
