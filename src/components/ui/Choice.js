import { useEffect, useId, useRef, useState } from "react";
import { PHONE } from "../../lib/media";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import BottomSheet from "./BottomSheet";
import Icon from "./Icon";
import "../../styles/picker.css";

const STEPS = { ArrowDown: 1, ArrowUp: -1 };

const Options = ({ id, label, options, value, onPick }) => {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
  }, []);

  const move = (event) => {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const rows = [...ref.current.children];
    rows[(rows.indexOf(document.activeElement) + step + rows.length) % rows.length].focus();
  };

  return (
    <span ref={ref} id={id} className="picker__options" role="listbox" aria-label={label} onKeyDown={move}>
      {options.map((option) => (
        <button key={option} type="button" role="option" aria-selected={option === value} onClick={() => onPick(option)}>
          {option}
          {option === value && <Icon name="check" size={18} />}
        </button>
      ))}
    </span>
  );
};

/** Picks one of a few options inside a sentence: a small menu, or a bottom sheet on phones. */
const Choice = ({ label, options, value, onChange, disabled }) => {
  const [open, setOpen] = useState(false);
  const [toLeft, setToLeft] = useState(false);
  const phone = useMediaQuery(PHONE);
  const ref = useRef(null);
  const buttonRef = useRef(null);
  const id = useId();

  const close = () => {
    setOpen(false);
    buttonRef.current.focus({ preventScroll: true });
  };

  const pick = (option) => {
    onChange(option);
    close();
  };

  useEffect(() => {
    if (!open || phone) return undefined;
    const closeOutside = (event) => !ref.current.contains(event.target) && setOpen(false);
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open, phone]);

  const toggle = () => {
    const { left, right } = buttonRef.current.getBoundingClientRect();
    setToLeft((left + right) / 2 > window.innerWidth / 2);
    setOpen(!open);
  };

  const list = <Options id={id} label={label} options={options} value={value} onPick={pick} />;

  return (
    <span
      ref={ref}
      className="picker"
      onKeyDown={(event) => event.key === "Escape" && open && close()}
      onBlur={({ relatedTarget }) => !phone && relatedTarget && !ref.current.contains(relatedTarget) && setOpen(false)}
    >
      <button
        ref={buttonRef}
        type="button"
        className="picker__button"
        aria-label={`${label}: ${value}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={toggle}
      >
        {value}
        <Icon name="chevronDown" size={24} />
      </button>
      {open && !phone && <span className={`picker__menu ${toLeft ? "picker__menu--left" : ""}`}>{list}</span>}
      {open && phone && (
        <BottomSheet title={label} onClose={close}>
          {list}
        </BottomSheet>
      )}
    </span>
  );
};

export default Choice;
