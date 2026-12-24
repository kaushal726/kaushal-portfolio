import Icon from "../../../components/ui/Icon";

const SIZE = 30;

/** A product's own logo, or one of the site's icons. */
const ToolLogo = ({ Logo, icon }) => (
  <i className="tool-logo">{Logo ? <Logo size={SIZE} aria-hidden="true" /> : <Icon name={icon} size={SIZE} />}</i>
);

export default ToolLogo;
