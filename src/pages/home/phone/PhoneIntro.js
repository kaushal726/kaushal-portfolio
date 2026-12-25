import { forwardRef } from "react";
import { portraitSizes } from "../../../content/portrait";
import { roleLine, shortBio } from "../../../content/profile";
import { links, routes } from "../../../content/site";
import ButtonLink from "../../../components/ui/ButtonLink";
import Marked from "../../../components/ui/Marked";
import Portrait from "../../../components/ui/Portrait";
import SkillRows from "../SkillRows";

const PhoneIntro = forwardRef((_, ref) => (
  <section ref={ref} id="about" className="panel phone">
    <p className="phone__hello">Namaste, I’m</p>
    <h1 className="phone__name">Kaushal Raj</h1>
    <Portrait className="phone__photo" sizes={portraitSizes[routes.home]} />
    <p className="phone__statement">
      <Marked>{shortBio}</Marked>
    </p>
    <p className="phone__quiet">{roleLine}.</p>
    <ButtonLink href={links.resume} icon="arrowOut">
      Read my resume
    </ButtonLink>
    <div className="phone__skills">
      <SkillRows />
    </div>
  </section>
));

export default PhoneIntro;
