import Icon from "../../../components/ui/Icon";
import { textMarks } from "../../../lib/textMarks";

const keepFocus = (event) => event.preventDefault(); // the text keeps its selection, and a phone its keyboard

const MarkBar = ({ fieldRef }) => (
  <div className="mark-bar" role="toolbar" aria-label="Format">
    {textMarks.map(({ label, icon, apply, wideOnly }) => (
      <button
        key={label}
        type="button"
        className={wideOnly && "wide-only"}
        aria-label={label}
        title={label}
        onMouseDown={keepFocus}
        onClick={() => apply(fieldRef.current)}
      >
        <Icon name={icon} size={20} />
      </button>
    ))}
  </div>
);

export default MarkBar;
