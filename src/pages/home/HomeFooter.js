import { useRef } from "react";
import { Link } from "react-router-dom";
import Heading from "../../components/ui/Heading";
import SignatureField, { FOOTER_LIGHTNESS } from "../../components/ui/SignatureField";
import SlideToEmail from "../../components/ui/SlideToEmail";
import { links, mailto, navigation, routes } from "../../content/site";
import { useSeen } from "../../hooks/useSeen";
import { prefersReducedMotion } from "../../lib/media";

const FIELD_OFFSET = 14; // starts the colours somewhere other than the hero does
const NAME = [..."Kaushal"];
const COLORS = ["#ffc933", "#ffb0c4", "#9fe3b6", "#a9c6ff", "#d3c8ff"];
const HOP = [
  { transform: "none" },
  { transform: "scale(1.08, 0.86)", offset: 0.18 },
  { transform: "translateY(-32%) scale(0.95, 1.08) rotate(-7deg)", offset: 0.5 },
  { transform: "scale(1.07, 0.9)", offset: 0.82 },
  { transform: "none" },
];

const elsewhere = [
  ["GitHub", links.github],
  ["LinkedIn", links.linkedin],
  ["Resume", links.resume],
  ["Knowledge bank", links.knowledgeBank],
];

/** The letters drop in one by one, and each one hops and takes a colour when it's touched. */
const PlayfulName = () => {
  const ref = useRef(null);
  const color = useRef(0);
  const seen = useSeen(ref);

  const hop = ({ currentTarget: letter }) => {
    if (letter.dataset.hopping) return;
    letter.style.color = COLORS[color.current % COLORS.length];
    color.current += 1;
    if (prefersReducedMotion()) return;
    letter.dataset.hopping = "yes";
    letter.animate(HOP, { duration: 620, easing: "ease-in-out" }).onfinish = () => delete letter.dataset.hopping;
  };

  return (
    <div ref={ref} className={`ending__name ${seen ? "is-seen" : ""}`} aria-hidden="true">
      {NAME.map((letter, index) => (
        <span key={index} style={{ "--order": index }} onPointerEnter={hop} onPointerDown={hop}>
          {letter}
        </span>
      ))}
    </div>
  );
};

const HomeFooter = () => (
  <footer className="panel ending">
    <SignatureField offset={FIELD_OFFSET} lightness={FOOTER_LIGHTNESS} />
    <div className="ending__call">
      <Heading>Let’s build something together.</Heading>
      <SlideToEmail>Start with an email</SlideToEmail>
    </div>
    <PlayfulName />
    <div className="ending__links">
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
        {elsewhere.map(([label, href]) => (
          <a key={href} className="text-link" href={href} target="_blank" rel="noreferrer">
            {label}
          </a>
        ))}
        <a className="text-link" href={mailto}>
          Email
        </a>
        <Link className="text-link" to={routes.privacy}>
          Privacy
        </Link>
      </nav>
    </div>
  </footer>
);

export default HomeFooter;
