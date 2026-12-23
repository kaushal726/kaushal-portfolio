import ButtonLink from "../../../components/ui/ButtonLink";
import { links } from "../../../content/site";

const facts = [
  { label: "Learning", color: "#E1D9FF", text: "AI engineering, next to my full-time work." },
  { label: "Automating", color: "#C2F0E6", text: "Backups, tests and releases run without me." },
  { label: "Sharing", color: "#FFE07A", text: "Whatever I learn goes into my public notes." },
];

const PhoneAbout = () => (
  <section id="about-me" className="panel phone" style={{ "--tint": "#FFE3EC" }}>
    <h2>A little about me</h2>
    <dl className="phone__facts">
      {facts.map(({ label, color, text }) => (
        <div key={label}>
          <dt className="phone__label" style={{ background: color }}>
            {label}
          </dt>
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
