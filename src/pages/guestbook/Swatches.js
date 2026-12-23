import Icon from "../../components/ui/Icon";

/** Picks one colour. `colors` maps a name to its colour. */
const Swatches = ({ label, kind, colors, value, onChange }) => (
  <div className={`swatches swatches--${kind}`} role="group" aria-label={label}>
    {Object.entries(colors).map(([name, color]) => (
      <button
        key={name}
        type="button"
        className="swatch"
        aria-label={`${name} ${kind}`}
        aria-pressed={name === value}
        style={{ background: color }}
        onClick={() => onChange(name)}
      >
        {name === value && <Icon name="check" size={20} stroke={3} />}
      </button>
    ))}
  </div>
);

export default Swatches;
