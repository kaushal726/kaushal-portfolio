import { Link } from "react-router-dom";
import { links, navigation, routes } from "../../content/site";
import SignatureField, { FOOTER_LIGHTNESS } from "../ui/SignatureField";
import SmallName from "../ui/SmallName";

const FIELD_OFFSET = 9; // starts the colours somewhere other than the Home hero does

const elsewhere = [
  ["GitHub", links.github],
  ["LinkedIn", links.linkedin],
  ["Resume", links.resume],
  ["Knowledge bank", links.knowledgeBank],
];

// By day of the week, from Sunday
const GREETINGS = [
  "Happy Sunday! Enjoy your day off!",
  "Happy Monday! Have a good week!",
  "Happy Tuesday! Enjoy your day!",
  "Happy Wednesday! You’re halfway there!",
  "Happy Thursday! Almost the weekend!",
  "Happy Friyay! Enjoy your Friday!",
  "Happy Saturday! Enjoy your weekend!",
];

const SignOff = () => {
  const today = new Date();
  return (
    <div className="footer__end">
      <b>{GREETINGS[today.getDay()]}</b>
      <span>© {today.getFullYear()} Designed &amp; Developed by Kaushal Raj. All rights reserved.</span>
    </div>
  );
};

const SiteFooter = () => (
  <footer className="panel footer">
    <SignatureField offset={FIELD_OFFSET} lightness={FOOTER_LIGHTNESS} />
    <div>
      <div className="footer__signature" role="img" aria-label="Kaushal Raj">
        <SmallName />
      </div>
      <p>Full-stack and DevOps developer. Open to collaboration.</p>
    </div>
    <nav aria-label="Pages">
      {navigation.map(({ label, to }) => (
        <Link key={to} className="text-link" to={to}>
          {label}
        </Link>
      ))}
    </nav>
    <nav aria-label="Elsewhere">
      {elsewhere.map(([label, href]) => (
        <a key={href} className="text-link" href={href} target="_blank" rel="noreferrer">
          {label}
        </a>
      ))}
      <Link className="text-link" to={routes.privacy}>
        Privacy
      </Link>
    </nav>
    <SignOff />
  </footer>
);

export default SiteFooter;
