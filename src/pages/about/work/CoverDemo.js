import { useState } from "react";
import { inIndianDigits } from "../../../lib/money";
import "../../../styles/work/cover.css";

const COVER = 2000;
const menu = [
  { name: "Mojito", price: 450 },
  { name: "Platter", price: 780 },
  { name: "Nachos", price: 320 },
];

/** The money paid at the door is spent inside, one order after another. */
const CoverDemo = () => {
  const [spent, setSpent] = useState(0);
  const left = Math.max(0, COVER - spent);
  const extra = Math.max(0, spent - COVER);

  const says = () => {
    if (extra) return `The cover is used up. Only ₹${inIndianDigits(extra)} is left to pay.`;
    return spent ? "Paid from the cover. Nothing to pay yet." : "Order something on it.";
  };

  return (
    <div className="cover">
      <div className="cover__card">
        <i style={{ transform: `scaleX(${left / COVER})` }} />
        <span>Cover left</span>
        <b>₹{inIndianDigits(left)}</b>
        <small>of ₹{inIndianDigits(COVER)} paid at the door</small>
      </div>
      <p className="work__says" aria-live="polite">
        {says()}
      </p>
      <div className="cover__menu">
        {menu.map(({ name, price }) => (
          <button key={name} type="button" disabled={extra > 0} onClick={() => setSpent(spent + price)}>
            {name}
            <span>₹{price}</span>
          </button>
        ))}
      </div>
      <button type="button" className="work__button" disabled={!spent} onClick={() => setSpent(0)}>
        New guest
      </button>
    </div>
  );
};

export default CoverDemo;
