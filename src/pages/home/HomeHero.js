import { useEffect, useRef, useState } from "react";
import { useScrollHint } from "../../hooks/useScrollHint";
import { onScroll, glideToElement } from "../../lib/scroller";
import { prefersReducedMotion } from "../../lib/media";
import SignatureField from "../../components/ui/SignatureField";
import Signature from "./Signature";

const SHRINK = 0.07;
const CORNER = 56;
const SIGNATURE_DRIFT = 0.22;

const HomeHero = ({ nextRef }) => {
  const heroRef = useRef(null);
  const signatureRef = useRef(null);
  const fieldRef = useRef(null);
  const [written, setWritten] = useState(false);
  useScrollHint(written);

  // The hero settles back like a card as the page slides over it.
  useEffect(
    () =>
      onScroll((y, viewport) => {
        if (y > viewport * 1.1) return;
        const progress = prefersReducedMotion() ? 0 : Math.min(1, y / viewport);
        heroRef.current.style.transform = `scale(${1 - progress * SHRINK})`;
        heroRef.current.style.borderRadius = `${progress * CORNER}px`;
        signatureRef.current.style.transform = `translateY(${progress * viewport * SIGNATURE_DRIFT}px)`;
      }),
    []
  );

  return (
    <section ref={heroRef} className="home-hero" aria-label="Kaushal Raj">
      <SignatureField ref={fieldRef} />
      <div className={`home-hero__night ${written ? "is-over" : ""}`} />
      <div ref={signatureRef} className="home-hero__signature">
        <Signature onWritten={setWritten} onPenMove={(x, y) => fieldRef.current.shineAt(x, y)} />
      </div>
      <button type="button" className="home-hero__scroll" onClick={() => glideToElement(nextRef.current)}>
        <span className="home-hero__hint">Scroll down</span>
        <span className="home-hero__mouse" aria-hidden="true">
          <span />
        </span>
      </button>
    </section>
  );
};

export default HomeHero;
