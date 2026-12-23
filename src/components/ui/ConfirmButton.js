import { useState } from "react";

/** For something that can't be undone: the first press asks, the second one does it. */
const ConfirmButton = ({ question, onConfirm, disabled, children }) => {
  const [asking, setAsking] = useState(false);
  return (
    <button
      type="button"
      className="pill"
      disabled={disabled}
      onClick={asking ? onConfirm : () => setAsking(true)}
      onBlur={() => setAsking(false)}
    >
      {asking ? question : children}
    </button>
  );
};

export default ConfirmButton;
