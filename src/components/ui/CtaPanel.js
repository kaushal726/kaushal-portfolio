import { Link } from "react-router-dom";
import Icon from "./Icon";

const CtaPanel = ({ to, color, children }) => (
  <Link className="panel cta" to={to} style={{ "--tint": color }}>
    <span className="title">{children}</span>
    <span className="round cta__arrow">
      <Icon name="arrowRight" size={30} />
    </span>
  </Link>
);

export default CtaPanel;
