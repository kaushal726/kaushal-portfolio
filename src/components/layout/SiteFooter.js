import { Link } from "react-router-dom";
import signature from "../../assets/signature.svg";
import { links, navigation, routes } from "../../content/site";
import SignatureField, { FOOTER_LIGHTNESS } from "../ui/SignatureField";

const FIELD_OFFSET = 9; // starts the colours somewhere other than the Home hero does

const elsewhere = [
  ["GitHub", links.github],
  ["LinkedIn", links.linkedin],
  ["Resume", links.resume],
  ["Knowledge bank", links.knowledgeBank],
];

const SiteFooter = () => (
  <footer className="panel footer">
    <SignatureField offset={FIELD_OFFSET} lightness={FOOTER_LIGHTNESS} />
    <div>
      <img className="footer__signature" src={signature} alt="Kaushal Raj" />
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
  </footer>
);

export default SiteFooter;
