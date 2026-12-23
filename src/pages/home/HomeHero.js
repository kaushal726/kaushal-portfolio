import { useEffect, useRef } from "react";
import signature from "../../assets/signature.svg";
import { onScroll, glideToElement } from "../../lib/scroller";
import { prefersReducedMotion } from "../../lib/media";
import SignatureField from "../../components/ui/SignatureField";

const SHRINK = 0.07;
const CORNER = 56;
const SIGNATURE_DRIFT = 0.22;

const HomeHero = ({ nextRef }) => {
  const heroRef = useRef(null);
  const signatureRef = useRef(null);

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
      <SignatureField />
      <div ref={signatureRef} className="home-hero__signature">
        <img src={signature} alt="Kaushal Raj, signed" width="2000" height="916" />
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
