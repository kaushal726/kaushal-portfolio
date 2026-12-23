import { forwardRef } from "react";
import photo from "../../../assets/kaushal.jpg";
import { roleLine } from "../../../content/profile";
import { links } from "../../../content/site";
import ButtonLink from "../../../components/ui/ButtonLink";
import SkillRows from "../SkillRows";

const PhoneIntro = forwardRef((_, ref) => (
  <section ref={ref} id="about" className="panel phone" style={{ "--tint": "#F4F3F6" }}>
    <p className="phone__hello">Namaste, I’m</p>
    <h1 className="phone__name">Kaushal Raj</h1>
    <img className="phone__photo" src={photo} alt="Kaushal Raj" width="860" height="937" data-reveal />
    <p className="phone__statement">I build web apps end to end, from the database to the last button.</p>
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
