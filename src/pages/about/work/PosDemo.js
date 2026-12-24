import { useState } from "react";
import { inIndianDigits } from "../../../lib/money";
import "../../../styles/work/pos.css";

const menu = [
  { name: "Nachos", price: 320 },
  { name: "Lime soda", price: 120 },
  { name: "Tikka", price: 390 },
  { name: "Fries", price: 210 },
];
const BILLS_SHOWN = 6;
const FULL_BAR = 1500; // a bill this big fills the report's height

const priceOf = (order) => menu.reduce((total, { price }, index) => total + price * order[index], 0);
const emptyOrder = menu.map(() => 0);

/** Tap food onto a bill, take the payment, and watch the day's report grow. */
const PosDemo = () => {
  const [order, setOrder] = useState([1, 2, 0, 0]);
  const [bills, setBills] = useState([640, 980, 450]);
  const total = priceOf(order);

  const add = (item) => setOrder(order.map((count, index) => (index === item ? count + 1 : count)));
  const pay = () => {
    setBills([...bills, total]);
    setOrder(emptyOrder);
  };

  return (
    <div className="pos">
      <div className="pos__report">
        <p>
          Today
          <b>₹{inIndianDigits(bills.reduce((sum, bill) => sum + bill, 0))}</b>
        </p>
        <div>
          {bills.slice(-BILLS_SHOWN).map((bill, index) => (
            <i
              key={bills.length - Math.min(BILLS_SHOWN, bills.length) + index}
              style={{ height: `${Math.min(100, (bill / FULL_BAR) * 100)}%` }}
            />
          ))}
        </div>
      </div>
      <div className="pos__till">
        <div className="pos__menu">
          {menu.map(({ name, price }, index) => (
            <button key={name} type="button" onClick={() => add(index)}>
              {name}
              <span>₹{price}</span>
              {order[index] > 0 && <b key={order[index]}>{order[index]}</b>}
            </button>
          ))}
        </div>
        <button type="button" className="pos__pay" disabled={!total} onClick={pay}>
          {total ? `Take ₹${inIndianDigits(total)}` : "Tap something to order"}
        </button>
      </div>
    </div>
  );
};

export default PosDemo;
