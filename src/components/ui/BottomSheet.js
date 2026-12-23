import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";
import "../../styles/sheet.css";

const CLOSE_DISTANCE = 90; // how far down the handle must be pulled to close

/** A panel that slides up over the page on phones. Render it only while it is open. */
const BottomSheet = ({ title, tint, onClose, children }) => {
  const ref = useRef(null);
  const pullStart = useRef(null);

  useEffect(() => {
    const sheet = ref.current;
    const page = document.documentElement;
    sheet.showModal();
    page.classList.add("has-sheet");
    return () => {
      sheet.close();
      page.classList.remove("has-sheet");
    };
  }, []);

  const pull = (event) => {
    if (pullStart.current === null) return;
    ref.current.style.translate = `0 ${Math.max(0, event.clientY - pullStart.current)}px`;
  };

  const release = (event) => {
    if (pullStart.current === null) return;
    const distance = event.clientY - pullStart.current;
    pullStart.current = null;
    if (distance > CLOSE_DISTANCE) onClose();
    else ref.current.style.translate = "";
  };

  return createPortal(
    <dialog
      ref={ref}
      className={tint ? "sheet sheet--tinted" : "sheet"}
      style={{ "--sheet-tint": tint }}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <div className="sheet__body">
        <div
          className="sheet__top"
          onPointerDown={(event) => {
            if (event.target.closest("button")) return;
            pullStart.current = event.clientY;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={pull}
          onPointerUp={release}
          onPointerCancel={release}
        >
          <h2>{title}</h2>
          <button type="button" className="sheet__close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="sheet__content">{children}</div>
      </div>
    </dialog>,
    document.body
  );
};

export default BottomSheet;
