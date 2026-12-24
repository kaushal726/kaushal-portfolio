import { Link } from "react-router-dom";
import Icon from "./Icon";

const CtaPanel = ({ to, wash = "mist", children }) => (
  <Link className={`panel panel--${wash} cta`} to={to}>
    <span className="title">{children}</span>
    <span className="round cta__arrow">
      <Icon name="arrowRight" size={30} />
    </span>
  </Link>
);

export default CtaPanel;
