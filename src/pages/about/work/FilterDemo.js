import { useState } from "react";
import Icon from "../../../components/ui/Icon";
import "../../../styles/work/filter.css";

const FRUITS = [
  { name: "Mango", price: 120 },
  { name: "Apple", price: 180 },
  { name: "Banana", price: 60 },
  { name: "Guava", price: 80 },
  { name: "Grapes", price: 140 },
];
const CHEAP = 100;

/** A list to search, filter and sort, all at once. */
const FilterDemo = () => {
  const [typed, setTyped] = useState("");
  const [cheapOnly, setCheapOnly] = useState(false);
  const [sorted, setSorted] = useState(false);

  const shown = FRUITS.filter(
    ({ name, price }) => name.toLowerCase().includes(typed.trim().toLowerCase()) && (!cheapOnly || price < CHEAP)
  );
  if (sorted) shown.sort((a, b) => a.price - b.price);

  return (
    <div className="sift">
      <label className="sift__search">
        <Icon name="search" size={20} />
        <input value={typed} onChange={(event) => setTyped(event.target.value)} placeholder="Search fruit" aria-label="Search fruit" />
      </label>
      <div className="sift__options">
        <button type="button" aria-pressed={cheapOnly} onClick={() => setCheapOnly(!cheapOnly)}>
          Under ₹{CHEAP}
        </button>
        <button type="button" aria-pressed={sorted} onClick={() => setSorted(!sorted)}>
          Cheapest first
        </button>
      </div>
      <ul className="sift__list">
        {FRUITS.map((fruit) => {
          const place = shown.indexOf(fruit);
          return (
            <li key={fruit.name} aria-hidden={place < 0} className={place < 0 ? "is-out" : ""} style={{ "--place": Math.max(0, place) }}>
              {fruit.name}
              <b>₹{fruit.price}</b>
            </li>
          );
        })}
        {!shown.length && <li className="sift__none">Nothing like that here.</li>}
      </ul>
    </div>
  );
};

export default FilterDemo;
