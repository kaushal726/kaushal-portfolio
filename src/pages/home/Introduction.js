import { forwardRef } from "react";
import photo from "../../assets/kaushal.jpg";
import { background, bio, offer, roleLine } from "../../content/profile";
import { links, routes } from "../../content/site";
import ButtonLink from "../../components/ui/ButtonLink";
import SkillRows from "./SkillRows";

const Introduction = forwardRef((_, ref) => (
  <section ref={ref} id="about" className="panel" style={{ "--tint": "#F4F3F6" }}>
    <div className="intro">
      <img className="intro__photo" src={photo} alt="Kaushal Raj" width="860" height="937" data-reveal />
      <div data-reveal>
        <p className="intro__hello">Namaste, I’m</p>
        <h1 className="intro__name">Kaushal Raj</h1>
        <p className="intro__role">{roleLine}</p>
      </div>
    </div>
    <div className="intro__text">
      <p>{bio}</p>
      <p>
        {background} {offer}
      </p>
    </div>
    <div className="row intro__actions">
      <ButtonLink href={links.resume} icon="arrowOut">
        Read my resume
      </ButtonLink>
      <ButtonLink to={routes.work} light>
        See my work
      </ButtonLink>
    </div>
    <SkillRows />
  </section>
));

export default Introduction;
