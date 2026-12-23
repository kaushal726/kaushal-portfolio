import { Link } from "react-router-dom";
import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import ButtonLink from "../../components/ui/ButtonLink";
import CtaPanel from "../../components/ui/CtaPanel";
import Heading from "../../components/ui/Heading";
import WideOnly from "../../components/ui/WideOnly";
import { headlineNumbers } from "../../content/ebillx";
import { ebillxHighlights } from "../../content/ebillxRules";
import { routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import ArchitectureGallery from "./ArchitectureGallery";
import "../../styles/work.css";

const HERO_COLORS = ["#2F6BE8", "#1741A6", "#6FA4FF", "#0B2A73", "#3F8CFF"];

// e-BillX from top to bottom, one row per layer.
const layers = [
  { tone: "screen", parts: ["React 19 client"] },
  { tone: "guard", parts: ["Rate limit", "Identity", "Plan"] },
  { tone: "module", parts: ["Sales", "Stock", "Payments", "+ 9"] },
  { tone: "store", parts: ["MongoDB, 15 collections, 23 indexes"] },
];

const principles = [
  {
    title: "Shape the data first",
    text: "The schema decides what is easy later. Screens and endpoints come after it.",
    color: "#FFC933",
  },
  {
    title: "Guard every write",
    text: "If two things must agree, they are saved in the same transaction or not at all.",
    color: "#5FC4C9",
  },
  {
    title: "Know the next limit",
    text: "I would rather write down what breaks first than promise that nothing will.",
    color: "#8CBBFF",
  },
];

const EbillxPreview = () => (
  <section className="panel" style={{ "--tint": "#8FDDAE" }}>
    <div className="project">
      <div>
        <h2 className="project__name">e‑BillX</h2>
        <p className="project__text">
          Billing, stock, dues and salaries for many shops at once. It is a modular monolith, so one bill can stay
          inside one transaction.
        </p>
        <div className="project__numbers">
          {headlineNumbers.map(({ value, short }) => (
            <div key={short}>
              <b>{value}</b>
              <span>{short}</span>
            </div>
          ))}
        </div>
        <ButtonLink to={routes.ebillx} icon="arrowRight">
          Open the architecture
        </ButtonLink>
        <p className="project__stack wide-only">Node.js, Express, MongoDB, React, TypeScript</p>
      </div>
      <div className="layers wide-only">
        {layers.map(({ tone, parts }) => (
          <div key={tone} className={`layers__row layers__row--${tone}`} data-reveal>
            {parts.map((part) => (
              <span key={part}>{part}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const EbillxHighlights = () => (
  <section className="panel panel--dark">
    <Heading>What holds e‑BillX up</Heading>
    <div className="highlights">
      {ebillxHighlights.map(({ title, text, color, Art, to }) => (
        <Link key={title} to={to} className="highlight" style={{ background: color }} data-reveal>
          <div className="highlight__art">
            <Art />
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
        </Link>
      ))}
    </div>
  </section>
);

const Principles = () => (
  <section className="panel panel--dark">
    <Heading>How I decide</Heading>
    <div className="principles">
      {principles.map(({ title, text, color }) => (
        <div key={title} className="card" style={{ background: color }}>
          <h3>{title}</h3>
          <p className="card__text">{text}</p>
        </div>
      ))}
    </div>
  </section>
);

const WorkPage = () => {
  usePageTitle("Work");

  return (
    <>
      <PageHero colors={HERO_COLORS}>
        <Heading as="h1" className="display">
          Built to hold up.
        </Heading>
        <p className="lead">
          e‑BillX is the project I’m proudest of, and most of this page. After it come the architectures I’ve built
          with.
        </p>
      </PageHero>
      <EbillxPreview />
      <WideOnly>
        <EbillxHighlights />
      </WideOnly>
      <ArchitectureGallery />
      <WideOnly>
        <Principles />
      </WideOnly>
      <CtaPanel to={routes.contact} color="#FFC933">
        Need someone who thinks like this?
      </CtaPanel>
      <SiteFooter />
    </>
  );
};

export default WorkPage;
