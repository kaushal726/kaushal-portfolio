import photo from "../../assets/kaushal.jpg";
import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import ButtonLink from "../../components/ui/ButtonLink";
import Heading from "../../components/ui/Heading";
import PhoneList from "../../components/ui/PhoneList";
import WideOnly from "../../components/ui/WideOnly";
import { bio, exploring, offer, services } from "../../content/profile";
import { links, routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import CareerTimeline from "./CareerTimeline";
import CodeStyle from "./CodeStyle";
import Toolbox from "./Toolbox";
import "../../styles/about.css";

const HERO_COLORS = ["#FFC933", "#FFB61F", "#FFE48A", "#FFD65C", "#FFEDB3"];

const AboutPage = () => {
  usePageTitle("About");

  return (
    <>
      <PageHero colors={HERO_COLORS} ink className="about-cover">
        <div className="about-hero">
          <div>
            <Heading as="h1" className="display">
              I like owning the whole thing.
            </Heading>
            <p className="lead">{bio}</p>
            <div className="row about-hero__actions">
              <ButtonLink href={links.resume} icon="arrowOut">
                Read my resume
              </ButtonLink>
              <ButtonLink to={routes.work} light>
                See my work
              </ButtonLink>
            </div>
          </div>
          <img src={photo} alt="Kaushal Raj" width="860" height="937" data-reveal />
        </div>
      </PageHero>
      <section className="panel" style={{ "--tint": "#F4F3F6" }}>
        <Heading>What I do</Heading>
        <p className="lead wide-only">
          {offer} {exploring}
        </p>
        <PhoneList items={services}>
          <div className="services">
            {services.map(({ title, text, color, Art }) => (
              <div key={title} className="card" style={{ "--tint": color }} data-reveal>
                <div className="services__art">
                  <Art />
                </div>
                <h3 className="subtitle">{title}</h3>
                <p className="card__text">{text}</p>
              </div>
            ))}
          </div>
        </PhoneList>
      </section>
      <CareerTimeline />
      <WideOnly>
        <CodeStyle />
      </WideOnly>
      <Toolbox />
      <SiteFooter />
    </>
  );
};

export default AboutPage;
