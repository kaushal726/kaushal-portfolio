import { architectures } from "../../content/architectures";
import PhoneList from "./PhoneList";
import "../../styles/architectureSheet.css";

const items = architectures.map(({ name, ...architecture }) => ({ title: name, ...architecture }));

const Details = ({ tagline, text, stack, Art }) => (
  <>
    <div className="architecture-sheet__art">
      <Art />
    </div>
    <p className="architecture-sheet__tagline">{tagline}</p>
    <p>{text}</p>
    <div className="row architecture-sheet__stack">
      {stack.map((item) => (
        <span key={item} className="tag">
          {item}
        </span>
      ))}
    </div>
  </>
);

/** Every architecture, opening in a sheet on phones. Larger screens show `children`. */
const ArchitectureList = ({ look, limit, children }) => (
  <PhoneList items={items} look={look} limit={limit} renderSheet={(item) => <Details {...item} />}>
    {children}
  </PhoneList>
);

export default ArchitectureList;
