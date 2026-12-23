import Cover, { covers } from "../../../components/illustrations/Cover";

const CoverPicker = ({ value, onPick }) => (
  <div className="cover-picker" role="group" aria-label="Cover">
    {covers.map(({ name, label }) => (
      <button key={name} type="button" aria-label={label} aria-pressed={name === value} onClick={() => onPick(name)}>
        <Cover name={name} />
      </button>
    ))}
  </div>
);

export default CoverPicker;
