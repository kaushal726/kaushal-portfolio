import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import signature from "../../assets/signature.svg";
import { links, mailto, navigation, routes } from "../../content/site";
import { prefersReducedMotion } from "../../lib/media";
import { onScroll } from "../../lib/scroller";
import Heading from "../../components/ui/Heading";
import SignatureField, { FOOTER_LIGHTNESS } from "../../components/ui/SignatureField";
import SlideToEmail from "../../components/ui/SlideToEmail";

const FIELD_OFFSET = 14; // starts the colours somewhere other than the hero does
const RISE_FROM = 46; // percent of its own height

/** The big name at the very end, rising into place as it scrolls in. */
const RisingName = () => {
  const boxRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(
    () =>
      onScroll((_, viewport) => {
        const { top, height } = boxRef.current.getBoundingClientRect();
        if (top > viewport) return;
        const progress = prefersReducedMotion() ? 1 : Math.min(1, Math.max(0, (viewport - top) / height));
        nameRef.current.style.transform = `translateY(${(1 - progress) * RISE_FROM}%)`;
      }),
    []
  );

  return (
    <div ref={boxRef} className="ending__name">
      <SignatureField offset={FIELD_OFFSET} lightness={FOOTER_LIGHTNESS} />
      <img src={signature} alt="" />
      <span ref={nameRef} aria-hidden="true">
        Kaushal
      </span>
    </div>
  );
};

const HomeFooter = () => (
  <footer className="panel panel--sky ending">
    <div className="ending__call">
      <Heading>Let’s build something together.</Heading>
      <SlideToEmail>Start with an email</SlideToEmail>
    </div>
    <div className="ending__links">
      <p>Happy to talk through a schema, a scaling problem or a role, before there’s any code.</p>
      <nav aria-label="Pages">
        {navigation
          .filter(({ to }) => to !== routes.home)
          .map(({ label, to }) => (
            <Link key={to} className="text-link" to={to}>
              {label}
            </Link>
          ))}
      </nav>
      <nav aria-label="Elsewhere">
        <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="text-link" href={links.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
        <a className="text-link" href={links.knowledgeBank} target="_blank" rel="noreferrer">
          Knowledge bank
        </a>
        <a className="text-link" href={mailto}>
          Email
        </a>
        <Link className="text-link" to={routes.privacy}>
          Privacy
        </Link>
      </nav>
    </div>
    <RisingName />
  </footer>
);

export default HomeFooter;
