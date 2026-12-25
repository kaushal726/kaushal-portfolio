import { useEffect, useRef, useState } from "react";
import { useNavigationType } from "react-router-dom";
import { useGlidePast } from "../../hooks/useGlidePast";
import { useScrollHint } from "../../hooks/useScrollHint";
import { isFreshLoad } from "../../lib/freshLoad";
import { onScroll, glideToElement } from "../../lib/scroller";
import { prefersReducedMotion } from "../../lib/media";
import SignatureField from "../../components/ui/SignatureField";
import Signature from "./Signature";

const SHRINK = 0.07;
const CORNER = 56;

/**
 * The signature. It is written only when the site is opened or reloaded on Home. Coming here from another page, the name
 * is already there, and the page moves on to `nextRef` by itself. It stays in place while the page slides over it.
 */
const HomeHero = ({ nextRef }) => {
  const heroRef = useRef(null);
  const fieldRef = useRef(null);
  const [fresh] = useState(isFreshLoad);
  const [written, setWritten] = useState(!fresh);
  const isBack = useNavigationType() === "POP"; // Back returns to where you were
  useScrollHint(fresh && written);
  useGlidePast(nextRef, !fresh && !isBack);

  // It settles back like a card as the page slides over it.
  useEffect(
    () =>
      onScroll((y, viewport) => {
        if (y > viewport * 1.1) return;
        const progress = prefersReducedMotion() ? 0 : Math.min(1, y / viewport);
        heroRef.current.style.transform = `scale(${1 - progress * SHRINK})`;
        heroRef.current.style.borderRadius = `${progress * CORNER}px`;
      }),
    []
  );

  return (
    <div className="home-top">
      <section ref={heroRef} className={`home-hero ${fresh ? "" : "home-hero--known"}`} aria-label="Kaushal Raj">
        <SignatureField ref={fieldRef} />
        <div className={`home-hero__night ${written ? "is-over" : ""}`} />
        <div className="home-hero__signature">
          <Signature
            alreadyWritten={!fresh}
            onWritten={setWritten}
            onPenMove={(x, y) => fieldRef.current.shineAt(x, y)}
          />
        </div>
        <button type="button" className="home-hero__scroll" onClick={() => glideToElement(nextRef.current)}>
          <span className="home-hero__hint">Scroll down</span>
          <span className="home-hero__mouse" aria-hidden="true">
            <span />
          </span>
        </button>
      </section>
    </div>
  );
};

export default HomeHero;
