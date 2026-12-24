import { Link } from "react-router-dom";
import { links, routes } from "../../content/site";
import ButtonLink from "../ui/ButtonLink";
import SmallName from "../ui/SmallName";

/** The signature and the resume button at the top of every page except Home. `ink` is for light pages. */
const TopBar = ({ ink = false }) => (
  <div className={`topbar ${ink ? "topbar--ink" : ""}`}>
    <Link className="topbar__home" to={routes.home} aria-label="Kaushal Raj, home">
      <SmallName />
    </Link>
    <ButtonLink href={links.resume} icon="arrowOut" light>
      Resume
    </ButtonLink>
  </div>
);

export default TopBar;
