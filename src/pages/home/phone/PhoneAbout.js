import ButtonLink from "../../../components/ui/ButtonLink";
import { links } from "../../../content/site";
import MainWork from "../MainWork";

const facts = [
  { label: "Enthusiast", text: "AI engineering, my main focus after work." },
  { label: "Automating", text: "Backups, tests and releases run without me." },
  { label: "Sharing", text: "Whatever I learn goes into my public notes." },
];

const PhoneAbout = () => (
  <section id="about-me" className="panel panel--mist phone">
    <h2>A little about me</h2>
    <MainWork />
    <dl className="phone__facts">
      {facts.map(({ label, text }) => (
        <div key={label}>
          <dt className="phone__label">{label}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
    <ButtonLink href={links.knowledgeBank} icon="arrowOut">
      Read my notes
    </ButtonLink>
  </section>
);

export default PhoneAbout;
