import { useState } from "react";
import "../../../styles/work/bill.css";

// Made-up venues. The order stays the same, only the paper changes.
const designs = [
  { name: "Blue Door", look: "door", thanks: "See you Friday" },
  { name: "Mango Tree", look: "mango", thanks: "Come back hungry" },
  { name: "Terrace 9", look: "nine", thanks: "Mind the stairs" },
];
const order = [
  ["2 Lime soda", "₹240"],
  ["1 Nachos", "₹320"],
  ["1 Paneer tikka", "₹390"],
];

/** The same order printed in three different designs. */
const BillDemo = () => {
  const [open, setOpen] = useState(0);
  const { name, look, thanks } = designs[open];

  return (
    <div className="bills">
      <div className="bills__out">
        <div key={look} className={`bills__paper bills__paper--${look}`}>
          <h4>{name}</h4>
          <p>
            Table <mark>T4</mark>
          </p>
          <ul>
            {order.map(([item, price]) => (
              <li key={item}>
                {item}
                <mark>{price}</mark>
              </li>
            ))}
          </ul>
          <p className="bills__total">
            Total <mark>₹950</mark>
          </p>
          <p className="bills__thanks">{thanks}</p>
        </div>
      </div>
      <div className="bills__pick" role="group" aria-label="Bill design">
        {designs.map((design, index) => (
          <button
            key={design.name}
            type="button"
            className={`bills__swatch bills__swatch--${design.look}`}
            aria-pressed={index === open}
            onClick={() => setOpen(index)}
          >
            {design.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BillDemo;
