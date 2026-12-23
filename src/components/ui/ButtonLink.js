import { Link } from "react-router-dom";
import Icon from "./Icon";

/** Looks like a button, goes somewhere: `to` for our own pages, `href` for the rest of the web. */
const ButtonLink = ({ to, href, icon, light = false, children }) => {
  const className = `button${light ? " button--light" : ""}`;
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} size={18} />}
    </>
  );
  return to ? (
    <Link className={className} to={to}>
      {content}
    </Link>
  ) : (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  );
};

export default ButtonLink;
