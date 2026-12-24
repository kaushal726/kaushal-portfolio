import "../../styles/slider.css";

const SliderDots = ({ names, current, onSelect }) => (
  <div className="slider-dots">
    {names.map((name, index) => (
      <button
        key={name}
        type="button"
        aria-label={`Show ${name}`}
        aria-current={index === current}
        onClick={() => onSelect(index)}
      >
        <span />
      </button>
    ))}
  </div>
);

export default SliderDots;
