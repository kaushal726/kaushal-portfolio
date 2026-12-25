import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import ButtonLink from "../../components/ui/ButtonLink";
import Heading from "../../components/ui/Heading";
import Marked from "../../components/ui/Marked";
import Portrait from "../../components/ui/Portrait";
import { portraitSizes } from "../../content/portrait";
import { bio } from "../../content/profile";
import { jobsPath, links, routes } from "../../content/site";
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
              I like owning the whole system.
            </Heading>
            <p className="lead">
              <Marked>{bio}</Marked>
            </p>
            <div className="row about-hero__actions">
              <ButtonLink href={links.resume} icon="arrowOut">
                Read my resume
              </ButtonLink>
              <ButtonLink to={jobsPath} light>
                See my work
              </ButtonLink>
            </div>
          </div>
          <Portrait className="about-hero__photo" sizes={portraitSizes[routes.about]} />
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
