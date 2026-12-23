import { useEffect, useState } from "react";
import { SiGithub, SiGmail, SiLinkedin } from "react-icons/si";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import PhoneList from "../../components/ui/PhoneList";
import { links, mailto } from "../../content/site";
import { useNow } from "../../hooks/useNow";
import { timeInIndia } from "../../lib/time";

const COPIED_FOR = 2200;
const EMAIL_COLOR = "#BCE6E8";

const ways = [
  { title: "LinkedIn", href: links.linkedin, color: "#BCD6FF", Logo: SiLinkedin },
  { title: "GitHub", href: links.github, color: "#D2D2DC", Logo: SiGithub },
  { title: "Resume", href: links.resume, color: "#BDE7C8", icon: "briefcase" },
];

const useCopyEmail = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), COPIED_FOR);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
    } catch {
      window.location.href = mailto; // no clipboard here, so open the mail app instead
    }
  };

  return { copy, label: copied ? "Email copied" : "Copy my email" };
};

const DirectWays = () => {
  const now = useNow();
  const { copy, label } = useCopyEmail();
  const rows = [{ title: label, note: links.email, onSelect: copy, color: EMAIL_COLOR, Logo: SiGmail }, ...ways];

  return (
    <section className="panel" style={{ "--tint": "#F4F3F6" }}>
      <Heading>Or go direct</Heading>
      <p className="lead">It’s {timeInIndia(now)} where I am, in India.</p>
      <PhoneList items={rows}>
        <div className="ways">
          <button type="button" className="way" onClick={copy} style={{ background: EMAIL_COLOR }}>
            <span aria-live="polite">{label}</span>
            <Icon name="mail" size={28} />
          </button>
          {ways.map(({ title, href, color }) => (
            <a key={title} className="way" href={href} target="_blank" rel="noreferrer" style={{ background: color }}>
              {title}
              <Icon name="arrowOut" size={28} />
            </a>
          ))}
        </div>
      </PhoneList>
    </section>
  );
};

export default DirectWays;
