import { toolbox } from "../../content/toolbox";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import PhoneList from "../../components/ui/PhoneList";

const LOGO_SIZE = 30;

const Tool = ({ name, Logo, icon }) => (
  <li className="tool">
    {Logo ? <Logo size={LOGO_SIZE} aria-hidden="true" /> : <Icon name={icon} size={LOGO_SIZE} />}
    {name}
  </li>
);

const LOGOS_ON_TILE = 3;

const LogoRow = ({ tools }) => (
  <span className="tool-logos">
    {tools.slice(0, LOGOS_ON_TILE).map(({ name, Logo, icon }) =>
      Logo ? <Logo key={name} size={LOGO_SIZE} aria-hidden="true" /> : <Icon key={name} name={icon} size={LOGO_SIZE} />
    )}
  </span>
);

const tiles = toolbox.map((drawer) => ({ ...drawer, Art: () => <LogoRow tools={drawer.tools} /> }));

const ToolSheet = ({ text, ink, tools }) => (
  <>
    <p>{text}</p>
    <ul className="tool-sheet" style={{ color: ink }}>
      {tools.map((tool) => (
        <Tool key={tool.name} {...tool} />
      ))}
    </ul>
  </>
);

const Toolbox = () => (
  <section id="toolbox" className="panel" style={{ "--tint": "#F4F3F6" }}>
    <Heading>What’s in the toolbox</Heading>
    <PhoneList items={tiles} look="tiles" renderSheet={(drawer) => <ToolSheet {...drawer} />}>
      <div className="toolbox">
      {toolbox.map(({ title, text, size, color, ink, tools }) => (
        <div
          key={title}
          className={`drawer drawer--${size}`}
          style={{ background: color, "--drawer-ink": ink }}
          data-reveal
        >
          <h3>{title}</h3>
          <p>{text}</p>
          <ul>
            {tools.map((tool) => (
              <Tool key={tool.name} {...tool} />
            ))}
          </ul>
        </div>
      ))}
      </div>
    </PhoneList>
  </section>
);

export default Toolbox;
