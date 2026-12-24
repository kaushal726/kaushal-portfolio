import SiteFooter from "../../components/layout/SiteFooter";
import CtaPanel from "../../components/ui/CtaPanel";
import Heading from "../../components/ui/Heading";
import WideOnly from "../../components/ui/WideOnly";
import { routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import ArchitectureShelf from "./ArchitectureShelf";
import EbillxDeck from "./EbillxDeck";
import EbillxHero from "./EbillxHero";
import "../../styles/work.css";

const principles = [
  {
    title: "Shape the data first",
    text: "The schema decides what is easy later. Screens and endpoints come after it.",
  },
  {
    title: "Guard every write",
    text: "If two things must agree, they are saved in the same transaction or not at all.",
  },
  {
    title: "Know the next limit",
    text: "I would rather write down what breaks first than promise that nothing will.",
  },
];

const Principles = () => (
  <section className="panel panel--dark">
    <Heading>How I decide</Heading>
    <div className="principles">
      {principles.map(({ title, text }) => (
        <div key={title} className="card">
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
      <EbillxHero />
      <div className="work-row">
        <EbillxDeck />
        <ArchitectureShelf />
      </div>
      <WideOnly>
        <Principles />
      </WideOnly>
      <CtaPanel to={routes.contact} wash="blush">
        Need someone who thinks like this?
      </CtaPanel>
      <SiteFooter />
    </>
  );
};

export default WorkPage;
