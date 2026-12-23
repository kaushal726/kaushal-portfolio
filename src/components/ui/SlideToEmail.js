import { useRef } from "react";
import { mailto } from "../../content/site";
import Icon from "./Icon";

const THUMB_SPACE = 112;
const TAP_DISTANCE = 6;
const FAR_ENOUGH = 0.7;

/** An email link you can click, or slide open. */
const SlideToEmail = ({ children }) => {
  const thumbRef = useRef(null);
  const drag = useRef(null);
  const letGoEarly = useRef(false);

  const start = (event) => {
    if (event.button) return;
    const link = event.currentTarget;
    drag.current = { from: event.clientX, distance: 0, max: link.clientWidth - THUMB_SPACE };
    link.setPointerCapture(event.pointerId);
    link.classList.add("slide--dragging");
  };

  const move = (event) => {
    if (!drag.current) return;
    drag.current.distance = Math.min(drag.current.max, Math.max(0, event.clientX - drag.current.from));
    thumbRef.current.style.transform = `translateX(${drag.current.distance}px)`;
  };

  const end = (event) => {
    if (!drag.current) return;
    const { distance, max } = drag.current;
    drag.current = null;
    letGoEarly.current = distance > TAP_DISTANCE && distance < max * FAR_ENOUGH;
    event.currentTarget.classList.remove("slide--dragging");
    thumbRef.current.style.transform = "";
  };

  const open = (event) => {
    if (letGoEarly.current) event.preventDefault();
    letGoEarly.current = false;
  };

  return (
    <a
      className="slide"
      href={mailto}
      draggable="false"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onClick={open}
    >
      <span ref={thumbRef} className="slide__thumb">
        <Icon name="arrowRight" size={26} stroke={2.4} />
      </span>
      <span className="slide__label">{children}</span>
    </a>
  );
};

export default SlideToEmail;
