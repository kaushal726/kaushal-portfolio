import Icon from "./Icon";
import "../../styles/slider.css";

const SliderArrows = ({ onPrevious, onNext }) => (
  <div className="row slider-arrows">
    <button type="button" className="round" onClick={onPrevious} aria-label="Previous">
      <Icon name="arrowLeft" />
    </button>
    <button type="button" className="round" onClick={onNext} aria-label="Next">
      <Icon name="arrowRight" />
    </button>
  </div>
);

export default SliderArrows;
