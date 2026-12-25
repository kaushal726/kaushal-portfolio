import { forwardRef } from "react";
import { portraitSizes } from "../../content/portrait";
import { bio, roleLine, work } from "../../content/profile";
import { jobsPath, links, routes } from "../../content/site";
import ButtonLink from "../../components/ui/ButtonLink";
import Marked from "../../components/ui/Marked";
import Portrait from "../../components/ui/Portrait";
import SkillRows from "./SkillRows";

const Introduction = forwardRef((_, ref) => (
  <section ref={ref} id="about" className="panel">
    <div className="intro">
      <Portrait className="intro__photo" sizes={portraitSizes[routes.home]} />
      <div data-reveal>
        <p className="intro__hello">Namaste, I’m</p>
        <h1 className="intro__name">Kaushal Raj</h1>
        <p className="intro__role">{roleLine}</p>
      </div>
    </div>
    <div className="intro__text">
      <p>
        <Marked>{bio}</Marked>
      </p>
      <p>
        <Marked>{work}</Marked>
      </p>
    </div>
    <div className="row intro__actions">
      <ButtonLink href={links.resume} icon="arrowOut">
        Read my resume
      </ButtonLink>
      <ButtonLink to={jobsPath} light>
        See my work
      </ButtonLink>
    </div>
    <SkillRows />
  </section>
));

export default Introduction;
