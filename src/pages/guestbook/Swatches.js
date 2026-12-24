import Icon from "../../components/ui/Icon";

const Pen = ({ color }) => (
  <svg viewBox="0 0 44 108" aria-hidden="true">
    <path d="M17 14q5-12 10 0v10H17z" fill={color} />
    <path d="M13 24h18l4 18H9z" fill="#ddd7c9" />
    <path d="M9 42h26v52q0 10-10 10h-6q-10 0-10-10z" fill={color} />
    <path d="M15 50v38" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const Paper = ({ color, isPicked }) => (
  <span className="swatch__paper" style={{ background: color }}>
    {isPicked && <Icon name="check" size={22} stroke={3} />}
  </span>
);

const shapes = { pen: Pen, paper: Paper };

/** Picks a pen or a paper by its colour. `colors` maps a name to its colour. */
const Swatches = ({ label, kind, colors, value, onChange }) => {
  const Shape = shapes[kind];
  return (
    <div className={`swatches swatches--${kind}`} role="group" aria-label={label}>
      {Object.entries(colors).map(([name, color]) => (
        <button
          key={name}
          type="button"
          className="swatch"
          aria-label={`${name} ${kind}`}
          aria-pressed={name === value}
          onClick={() => onChange(name)}
        >
          <Shape color={color} isPicked={name === value} />
        </button>
      ))}
    </div>
  );
};

export default Swatches;
