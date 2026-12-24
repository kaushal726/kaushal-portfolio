import photo from "../../assets/kaushal.jpg";
import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import ButtonLink from "../../components/ui/ButtonLink";
import Heading from "../../components/ui/Heading";
import { bio } from "../../content/profile";
import { links, routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import Jobs from "./Jobs";
import Toolbox from "./Toolbox";
import WhatIDo from "./WhatIDo";
import "../../styles/about.css";

const HERO_COLORS = ["#F6F2EA", "#FFE39A", "#FBF8F2", "#FFEFC4", "#F6F2EA"];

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
      <WhatIDo />
      <Jobs />
      <Toolbox />
      <SiteFooter />
    </>
  );
};

export default AboutPage;
