import { useEffect, useState } from "react";
import { SiGithub, SiGmail, SiLinkedin } from "react-icons/si";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import PhoneList from "../../components/ui/PhoneList";
import { links, mailto } from "../../content/site";
import { useNow } from "../../hooks/useNow";
import { timeInIndia } from "../../lib/time";

const COPIED_FOR = 2200;

const ways = [
  { title: "LinkedIn", href: links.linkedin, Logo: SiLinkedin },
  { title: "GitHub", href: links.github, Logo: SiGithub },
  { title: "Resume", href: links.resume, icon: "briefcase" },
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
  const rows = [{ title: label, note: links.email, onSelect: copy, Logo: SiGmail }, ...ways];

  return (
    <section className="panel panel--sky">
      <Heading>Or go direct</Heading>
      <p className="lead">It’s {timeInIndia(now)} where I am, in India.</p>
      <PhoneList items={rows}>
        <div className="ways">
          <button type="button" className="way" onClick={copy}>
            <span aria-live="polite">{label}</span>
            <Icon name="mail" size={28} />
          </button>
          {ways.map(({ title, href }) => (
            <a key={title} className="way" href={href} target="_blank" rel="noreferrer">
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
