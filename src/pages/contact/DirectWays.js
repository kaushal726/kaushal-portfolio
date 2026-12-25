import { SiGithub, SiLinkedin } from "react-icons/si";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import { links } from "../../content/site";
import EmailEnvelope from "./EmailEnvelope";
import "../../styles/directWays.css";

/** The top of a resume, sticking out of its tile. */
const ResumePage = () => (
  <span className="way__page">
    <b>Kaushal Raj</b>
    <i />
    <i />
    <i />
    <i />
  </span>
);

const ways = [
  { name: "linkedin", title: "LinkedIn", href: links.linkedin, Art: SiLinkedin },
  { name: "github", title: "GitHub", href: links.github, Art: SiGithub },
  { name: "resume", title: "Resume", href: links.resume, Art: ResumePage },
];

const DirectWays = () => (
  <section className="panel panel--sky">
    <Heading>Or go direct</Heading>
    <div className="ways">
      <EmailEnvelope />
      {ways.map(({ name, title, href, Art }) => (
        <a key={name} className={`way way--${name}`} href={href} target="_blank" rel="noreferrer">
          <span className="way__art" aria-hidden="true">
            <Art />
          </span>
          <span className="way__name">
            {title}
            <Icon name="arrowOut" size={24} />
          </span>
        </a>
      ))}
    </div>
  </section>
);

export default DirectWays;
