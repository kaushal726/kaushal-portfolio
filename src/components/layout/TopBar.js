import { Link } from "react-router-dom";
import signature from "../../assets/signature.svg";
import { links, routes } from "../../content/site";
import ButtonLink from "../ui/ButtonLink";

/** The signature and the resume button at the top of every page except Home. `ink` is for light pages. */
const TopBar = ({ ink = false }) => (
  <div className={`topbar ${ink ? "topbar--ink" : ""}`}>
    <Link className="topbar__home" to={routes.home} aria-label="Kaushal Raj, home">
      <img src={signature} alt="" />
    </Link>
    <ButtonLink href={links.resume} icon="arrowOut" light>
      Resume
    </ButtonLink>
  </div>
);

export default TopBar;
