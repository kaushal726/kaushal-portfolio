/** A row of pills where exactly one is on. */
const ToggleGroup = ({ label, options, value, onChange, className = "" }) => (
  <div className={`row ${className}`} role="group" aria-label={label}>
    {options.map((option) => (
      <button
        key={option}
        type="button"
        className="pill"
        aria-pressed={option === value}
        onClick={() => onChange(option)}
      >
        {option}
      </button>
    ))}
  </div>
);

export default ToggleGroup;
